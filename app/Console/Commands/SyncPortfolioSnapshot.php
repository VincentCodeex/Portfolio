<?php

namespace App\Console\Commands;

use App\Models\PortfolioContent;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class SyncPortfolioSnapshot extends Command
{
    protected $signature = 'portfolio:snapshot';

    protected $description = 'Export local portfolio records and uploaded media to database/seeders/portfolio_snapshot.json for Render deployment';

    public function handle(): int
    {
        $uploadsDir = base_path('image/uploads');
        File::ensureDirectoryExists($uploadsDir);

        $contents = PortfolioContent::with('media')
            ->orderBy('section')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $snapshot = [];

        foreach ($contents as $content) {
            $mediaItems = [];

            foreach ($content->media as $media) {
                $sourceRel = null;

                if ($media->file_name && File::exists(base_path('image/' . $media->file_name))) {
                    $sourceRel = $media->file_name;
                } elseif ($media->file_path && Storage::disk('public')->exists($media->file_path)) {
                    $safeName = basename($media->file_path);
                    $destPath = $uploadsDir . DIRECTORY_SEPARATOR . $safeName;
                    File::put($destPath, Storage::disk('public')->get($media->file_path));
                    $sourceRel = 'uploads/' . $safeName;
                }

                $mediaItems[] = [
                    'source_image' => $sourceRel,
                    'file_name' => $media->file_name,
                    'file_path' => $media->file_path,
                    'media_type' => $media->media_type,
                    'mime_type' => $media->mime_type,
                    'file_size' => $media->file_size,
                    'caption' => $media->caption,
                    'is_primary' => (bool) $media->is_primary,
                    'sort_order' => (int) $media->sort_order,
                ];
            }

            $snapshot[] = [
                'section' => $content->section,
                'title' => $content->title,
                'subtitle' => $content->subtitle,
                'academic_year' => $content->academic_year,
                'location' => $content->location,
                'category' => $content->category,
                'description' => $content->description,
                'highlights' => $content->highlights ?? [],
                'is_published' => (bool) $content->is_published,
                'sort_order' => (int) $content->sort_order,
                'media' => $mediaItems,
            ];
        }

        $target = database_path('seeders/portfolio_snapshot.json');
        File::put($target, json_encode($snapshot, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . PHP_EOL);

        $this->info('Exported ' . count($snapshot) . ' portfolio records to ' . $target);

        return self::SUCCESS;
    }
}
