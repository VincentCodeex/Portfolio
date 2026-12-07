<?php

namespace App\Http\Controllers;

use App\Models\PortfolioContent;
use App\Models\PortfolioMedia;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PortfolioApiController extends Controller
{
    private function noCacheJson(array $payload): JsonResponse
    {
        return response()->json($payload)
            ->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
            ->header('Pragma', 'no-cache')
            ->header('Expires', '0');
    }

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

        return $this->noCacheJson([
            'success' => true,
            'data' => $query->get(),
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

        return $this->noCacheJson([
            'success' => true,
            'data' => $query->get(),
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

        return $this->noCacheJson([
            'success' => true,
            'data' => $query->get(),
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

        return $this->noCacheJson([
            'success' => true,
            'data' => $query->orderBy('sort_order', 'asc')->orderBy('id', 'asc')->get(),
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

        return $this->noCacheJson([
            'success' => true,
            'data' => $content,
        ]);
    }
}

