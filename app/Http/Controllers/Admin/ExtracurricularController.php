<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortfolioContent;
use App\Models\PortfolioMedia;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExtracurricularController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = PortfolioContent::extracurricular()->with(['media', 'primaryMedia']);

        if ($request->filled('search')) {
            $search = trim($request->input('search'));
            $like = $this->likeOperator();
            $query->where(function ($q) use ($search, $like) {
                $q->where('title', $like, "%{$search}%")
                    ->orWhere('subtitle', $like, "%{$search}%")
                    ->orWhere('location', $like, "%{$search}%")
                    ->orWhere('academic_year', $like, "%{$search}%")
                    ->orWhere('description', $like, "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->input('category'));
        }

        if ($request->filled('published')) {
            $isPublished = filter_var($request->input('published'), FILTER_VALIDATE_BOOLEAN);
            $query->where('is_published', $isPublished);
        }

        $records = $query->orderBy('sort_order', 'asc')
            ->orderBy('id', 'desc')
            ->paginate($request->input('per_page', 15));

        return response()->json([
            'success' => true,
            'data' => $records,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'academic_year' => ['nullable', 'string', 'max:100'],
            'location' => ['nullable', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'highlights' => ['nullable', 'array'],
            'highlights.*' => ['string', 'max:255'],
            'is_published' => ['boolean'],
            'sort_order' => ['nullable', 'integer'],
            'media_ids' => ['nullable', 'array'],
            'media_ids.*' => ['integer', 'exists:portfolio_media,id'],
            'primary_media_id' => ['nullable', 'integer', 'exists:portfolio_media,id'],
        ]);

        $content = PortfolioContent::create([
            'section' => 'extracurricular',
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'academic_year' => $validated['academic_year'] ?? null,
            'location' => $validated['location'] ?? null,
            'category' => strtoupper(trim($validated['category'])),
            'description' => $validated['description'] ?? null,
            'highlights' => $validated['highlights'] ?? [],
            'is_published' => $validated['is_published'] ?? true,
            'sort_order' => $validated['sort_order'] ?? (PortfolioContent::extracurricular()->max('sort_order') + 1),
        ]);

        if (!empty($validated['media_ids'])) {
            $primaryId = $validated['primary_media_id'] ?? $validated['media_ids'][0];
            foreach ($validated['media_ids'] as $idx => $mId) {
                PortfolioMedia::where('id', $mId)->update([
                    'portfolio_content_id' => $content->id,
                    'is_primary' => ($mId == $primaryId),
                    'sort_order' => $idx + 1,
                ]);
            }
        }

        $content->load(['media', 'primaryMedia']);

        return response()->json([
            'success' => true,
            'message' => 'Extracurricular activity created successfully.',
            'data' => $content,
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $content = PortfolioContent::extracurricular()
            ->with(['media', 'primaryMedia'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $content,
        ]);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $content = PortfolioContent::extracurricular()->findOrFail($id);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'academic_year' => ['nullable', 'string', 'max:100'],
            'location' => ['nullable', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'highlights' => ['nullable', 'array'],
            'highlights.*' => ['string', 'max:255'],
            'is_published' => ['boolean'],
            'sort_order' => ['nullable', 'integer'],
            'media_ids' => ['nullable', 'array'],
            'media_ids.*' => ['integer', 'exists:portfolio_media,id'],
            'primary_media_id' => ['nullable', 'integer', 'exists:portfolio_media,id'],
        ]);

        $content->update([
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? null,
            'academic_year' => $validated['academic_year'] ?? null,
            'location' => $validated['location'] ?? null,
            'category' => strtoupper(trim($validated['category'])),
            'description' => $validated['description'] ?? null,
            'highlights' => $validated['highlights'] ?? [],
            'is_published' => $validated['is_published'] ?? $content->is_published,
            'sort_order' => $validated['sort_order'] ?? $content->sort_order,
        ]);

        if (isset($validated['media_ids'])) {
            $primaryId = $validated['primary_media_id'] ?? ($validated['media_ids'][0] ?? null);

            // Detach unselected media previously associated
            PortfolioMedia::where('portfolio_content_id', $content->id)
                ->whereNotIn('id', $validated['media_ids'])
                ->update(['portfolio_content_id' => null, 'is_primary' => false]);

            foreach ($validated['media_ids'] as $idx => $mId) {
                PortfolioMedia::where('id', $mId)->update([
                    'portfolio_content_id' => $content->id,
                    'is_primary' => ($mId == $primaryId),
                    'sort_order' => $idx + 1,
                ]);
            }
        }

        $content->load(['media', 'primaryMedia']);

        return response()->json([
            'success' => true,
            'message' => 'Extracurricular activity updated successfully.',
            'data' => $content,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $content = PortfolioContent::extracurricular()->findOrFail($id);

        foreach ($content->media as $media) {
            $media->delete();
        }

        $content->delete();

        return response()->json([
            'success' => true,
            'message' => 'Extracurricular activity and associated media deleted successfully.',
        ]);
    }

    public function togglePublish(int $id): JsonResponse
    {
        $content = PortfolioContent::extracurricular()->findOrFail($id);
        $content->is_published = !$content->is_published;
        $content->save();

        return response()->json([
            'success' => true,
            'message' => $content->is_published ? 'Activity published.' : 'Activity unpublished (draft).',
            'is_published' => $content->is_published,
        ]);
    }
}

