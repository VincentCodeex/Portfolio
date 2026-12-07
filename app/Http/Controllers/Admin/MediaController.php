<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortfolioMedia;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = PortfolioMedia::with('content:id,title,section,category');

        if ($request->filled('search')) {
            $search = trim($request->input('search'));
            $like = $this->likeOperator();
            $query->where(function ($q) use ($search, $like) {
                $q->where('file_name', $like, "%{$search}%")
                    ->orWhere('caption', $like, "%{$search}%");
            });
        }

        if ($request->filled('type') && in_array($request->input('type'), ['image', 'video'])) {
            $query->where('media_type', $request->input('type'));
        }

        if ($request->boolean('unassigned')) {
            $query->whereNull('portfolio_content_id');
        }

        if ($request->filled('content_id')) {
            $query->where('portfolio_content_id', $request->input('content_id'));
        }

        $records = $query->orderBy('id', 'desc')->paginate($request->input('per_page', 24));

        return response()->json([
            'success' => true,
            'data' => $records,
        ]);
    }

    public function upload(Request $request): JsonResponse
    {
        // Support either 'files' array or single 'file'
        $request->validate([
            'files' => ['nullable', 'array'],
            'files.*' => ['file', 'mimes:jpg,jpeg,png,webp,mp4,webm', 'mimetypes:image/jpeg,image/png,image/webp,video/mp4,video/webm', 'max:51200'],
            'file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,mp4,webm', 'mimetypes:image/jpeg,image/png,image/webp,video/mp4,video/webm', 'max:51200'],
            'portfolio_content_id' => ['nullable', 'integer', 'exists:portfolio_contents,id'],
            'caption' => ['nullable', 'string', 'max:255'],
        ]);

        $uploadedFiles = [];
        if ($request->hasFile('files')) {
            $uploadedFiles = $request->file('files');
        } elseif ($request->hasFile('file')) {
            $uploadedFiles = [$request->file('file')];
        }

        if (empty($uploadedFiles)) {
            return response()->json([
                'success' => false,
                'message' => 'No files were uploaded.',
            ], 422);
        }

        $createdMedia = [];
        $contentId = $request->input('portfolio_content_id');
        $caption = $request->input('caption');

        // Whitelist of strictly permitted extensions and image types
        $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp', 'mp4', 'webm'];
        $dangerousSubstrings = [
            '.php', '.phtml', '.phar', '.blade', '.exe', '.sh', '.bash',
            '.bat', '.cmd', '.js', '.vbs', '.py', '.pl', '.cgi', '.htaccess', '<script'
        ];

        // Ensure target directory exists on public disk
        Storage::disk('public')->makeDirectory('media');

        foreach ($uploadedFiles as $file) {
            $originalName = $file->getClientOriginalName();
            $clientExt = strtolower($file->getClientOriginalExtension());
            $serverExt = strtolower($file->extension() ?: $clientExt);

            // 1. Strict extension whitelist check
            if (!in_array($clientExt, $allowedExtensions) || !in_array($serverExt, $allowedExtensions)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unsupported or prohibited file extension: "' . htmlspecialchars($clientExt) . '".',
                ], 422);
            }

            // 2. Reject double extensions and dangerous patterns in file name
            foreach ($dangerousSubstrings as $bad) {
                if (stripos($originalName, $bad) !== false) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Prohibited file name format: potential security risk detected.',
                    ], 422);
                }
            }

            $mediaType = in_array($clientExt, ['mp4', 'webm']) ? 'video' : 'image';
            $fileSize = $file->getSize() ?: 0;

            // 3. Image Integrity & Deep Inspection
            if ($mediaType === 'image') {
                if ($fileSize > 15 * 1024 * 1024) { // 15MB image limit
                    return response()->json([
                        'success' => false,
                        'message' => 'Image "' . htmlspecialchars($originalName) . '" exceeds the 15MB limit.',
                    ], 422);
                }

                $imageInfo = @getimagesize($file->getRealPath());
                if ($imageInfo === false) {
                    return response()->json([
                        'success' => false,
                        'message' => 'The file "' . htmlspecialchars($originalName) . '" is corrupted or not a valid image.',
                    ], 422);
                }

                $detectedMime = $imageInfo['mime'] ?? '';
                $safeMimes = ['image/jpeg', 'image/png', 'image/webp'];
                if (!in_array($detectedMime, $safeMimes)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Detected unpermitted image MIME type: "' . htmlspecialchars($detectedMime) . '".',
                    ], 422);
                }
            } else {
                // Video validation (max 50MB)
                if ($fileSize > 50 * 1024 * 1024) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Video "' . htmlspecialchars($originalName) . '" exceeds the 50MB limit.',
                    ], 422);
                }
            }

            // 4. Secure Random Unique Filename (prevents overwrites & path traversal)
            $baseName = pathinfo($originalName, PATHINFO_FILENAME);
            $safeName = Str::slug($baseName);
            if (empty($safeName)) {
                $safeName = 'media';
            }
            $uniqueFilename = $safeName . '_' . bin2hex(random_bytes(6)) . '.' . $clientExt;

            // Store file securely using Laravel Storage on the 'public' disk
            $fileContents = file_get_contents($file->getRealPath());
            $storedPath = $file->storeAs('media', $uniqueFilename, 'public');
            $fileDataBase64 = ($fileContents !== false && $fileSize <= 8 * 1024 * 1024)
                ? base64_encode($fileContents)
                : null;

            $mimeType = $file->getMimeType() ?: ($mediaType === 'video' ? 'video/' . $clientExt : 'image/' . $clientExt);

            // Determine if this should be primary (if content has no primary media yet)
            $hasPrimary = false;
            if ($contentId) {
                $hasPrimary = PortfolioMedia::where('portfolio_content_id', $contentId)->where('is_primary', true)->exists();
            }

            $media = PortfolioMedia::create([
                'portfolio_content_id' => $contentId,
                'file_name' => $originalName,
                'file_path' => $storedPath,
                'media_type' => $mediaType,
                'mime_type' => $mimeType,
                'file_size' => $fileSize,
                'file_data' => $fileDataBase64,
                'caption' => $caption ?: pathinfo($originalName, PATHINFO_FILENAME),
                'is_primary' => !$hasPrimary && $contentId !== null,
                'sort_order' => $contentId ? (PortfolioMedia::where('portfolio_content_id', $contentId)->max('sort_order') + 1) : 0,
            ]);

            $createdMedia[] = $media;
        }

        return response()->json([
            'success' => true,
            'message' => count($createdMedia) . ' file(s) uploaded and validated successfully.',
            'data' => $createdMedia,
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $media = PortfolioMedia::findOrFail($id);

        $validated = $request->validate([
            'caption' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer'],
            'is_primary' => ['nullable', 'boolean'],
            'portfolio_content_id' => ['nullable', 'integer', 'exists:portfolio_contents,id'],
        ]);

        if (isset($validated['is_primary']) && $validated['is_primary'] && $media->portfolio_content_id) {
            // Set all other media for this content to not primary
            PortfolioMedia::where('portfolio_content_id', $media->portfolio_content_id)
                ->where('id', '!=', $media->id)
                ->update(['is_primary' => false]);
        }

        $media->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Media updated successfully.',
            'data' => $media,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $media = PortfolioMedia::findOrFail($id);
        $media->delete(); // Boot deleting hook removes file from disk

        return response()->json([
            'success' => true,
            'message' => 'Media file deleted successfully.',
        ]);
    }

    public function bulkDelete(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer', 'exists:portfolio_media,id'],
        ]);

        $count = 0;
        foreach ($validated['ids'] as $id) {
            $media = PortfolioMedia::find($id);
            if ($media) {
                $media->delete();
                $count++;
            }
        }

        return response()->json([
            'success' => true,
            'message' => "{$count} media item(s) deleted successfully.",
        ]);
    }
}

