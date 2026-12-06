<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortfolioContent;
use App\Models\PortfolioMedia;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function stats(): JsonResponse
    {
        $educationCount = PortfolioContent::education()->count();
        $extracurricularCount = PortfolioContent::extracurricular()->count();
        $campusLifeCount = PortfolioContent::campusLife()->count();
        $publishedCount = PortfolioContent::where('is_published', true)->count();
        $draftCount = PortfolioContent::where('is_published', false)->count();

        $photoCount = PortfolioMedia::where('media_type', 'image')->count();
        $videoCount = PortfolioMedia::where('media_type', 'video')->count();
        $totalMedia = PortfolioMedia::count();
        $totalStorageBytes = PortfolioMedia::sum('file_size') ?: 0;

        $recentUploads = PortfolioMedia::with('content:id,title,section')
            ->latest('id')
            ->limit(8)
            ->get();

        $recentContents = PortfolioContent::with('primaryMedia')
            ->latest('id')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'stats' => [
                'education_count' => $educationCount,
                'extracurricular_count' => $extracurricularCount,
                'campus_life_count' => $campusLifeCount,
                'published_count' => $publishedCount,
                'draft_count' => $draftCount,
                'photo_count' => $photoCount,
                'video_count' => $videoCount,
                'total_media' => $totalMedia,
                'total_storage_formatted' => $this->formatBytes($totalStorageBytes),
            ],
            'recent_uploads' => $recentUploads,
            'recent_contents' => $recentContents,
        ]);
    }

    private function formatBytes(int $bytes): string
    {
        if ($bytes >= 1073741824) {
            return number_format($bytes / 1073741824, 2) . ' GB';
        } elseif ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 2) . ' MB';
        } elseif ($bytes >= 1024) {
            return number_format($bytes / 1024, 2) . ' KB';
        } elseif ($bytes > 0) {
            return $bytes . ' B';
        }
        return '0 B';
    }
}

