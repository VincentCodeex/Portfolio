<?php

namespace App\Http\Controllers;

use App\Models\PortfolioContent;
use App\Models\PortfolioMedia;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PortfolioApiController extends Controller
{
    /**
     * Get published education records with associated media.
     */
    public function education(Request $request): JsonResponse
    {
        $query = PortfolioContent::education()
            ->published()
            ->with(['media'])
            ->orderBy('sort_order', 'asc')
            ->orderBy('id', 'asc');

        if ($request->filled('category')) {
            $cat = trim($request->input('category'));
            if ($cat !== 'ALL') {
                $query->where('category', $this->likeOperator(), "%{$cat}%");
            }
        }

        $records = $query->get();

        return response()->json([
            'success' => true,
            'data' => $records,
        ]);
    }

    /**
     * Get published extracurricular activities with associated media.
     */
    public function extracurricular(Request $request): JsonResponse
    {
        $query = PortfolioContent::extracurricular()
            ->published()
            ->with(['media'])
            ->orderBy('sort_order', 'asc')
            ->orderBy('id', 'asc');

        if ($request->filled('category')) {
            $query->where('category', $request->input('category'));
        }

        $records = $query->get();

        return response()->json([
            'success' => true,
            'data' => $records,
        ]);
    }

    /**
     * Get published campus life activities with associated media.
     */
    public function campusLife(Request $request): JsonResponse
    {
        $query = PortfolioContent::campusLife()
            ->published()
            ->with(['media'])
            ->orderBy('sort_order', 'asc')
            ->orderBy('id', 'asc');

        if ($request->filled('category')) {
            $query->where('category', $request->input('category'));
        }

        $records = $query->get();

        return response()->json([
            'success' => true,
            'data' => $records,
        ]);
    }

    /**
     * Get all published media items for gallery and lightbox views.
     */
    public function media(Request $request): JsonResponse
    {
        $query = PortfolioMedia::whereHas('content', function ($q) {
            $q->where('is_published', true);
        })->with('content:id,title,section,category');

        if ($request->filled('type') && in_array($request->input('type'), ['image', 'video'])) {
            $query->where('media_type', $request->input('type'));
        }

        $media = $query->orderBy('sort_order', 'asc')->orderBy('id', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $media,
        ]);
    }

    /**
     * Get single published content record.
     */
    public function show(int $id): JsonResponse
    {
        $content = PortfolioContent::published()
            ->with(['media'])
            ->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $content,
        ]);
    }
}

