<?php

use App\Http\Controllers\Admin\CampusLifeController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EducationController;
use App\Http\Controllers\Admin\ExtracurricularController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\PortfolioApiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Portfolio Routes
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return view('portfolio');
})->name('home');

// Public Portfolio Dynamic Endpoints
Route::prefix('api/portfolio')->group(function () {
    Route::get('/education', [PortfolioApiController::class, 'education']);
    Route::get('/extracurricular', [PortfolioApiController::class, 'extracurricular']);
    Route::get('/campus-life', [PortfolioApiController::class, 'campusLife']);
    Route::get('/media', [PortfolioApiController::class, 'media']);
    Route::get('/content/{id}', [PortfolioApiController::class, 'show']);
});

/*
|--------------------------------------------------------------------------
| Authentication API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('api/auth')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
});

/*
|--------------------------------------------------------------------------
| Protected Admin Management API Routes
|--------------------------------------------------------------------------
*/
Route::prefix('api/admin')->middleware(['admin'])->group(function () {
    // Dashboard Stats
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);

    // Education Management
    Route::get('/education', [EducationController::class, 'index']);
    Route::post('/education', [EducationController::class, 'store']);
    Route::get('/education/{id}', [EducationController::class, 'show']);
    Route::put('/education/{id}', [EducationController::class, 'update']);
    Route::delete('/education/{id}', [EducationController::class, 'destroy']);
    Route::patch('/education/{id}/toggle-publish', [EducationController::class, 'togglePublish']);

    // Extracurricular Management
    Route::get('/extracurricular', [ExtracurricularController::class, 'index']);
    Route::post('/extracurricular', [ExtracurricularController::class, 'store']);
    Route::get('/extracurricular/{id}', [ExtracurricularController::class, 'show']);
    Route::put('/extracurricular/{id}', [ExtracurricularController::class, 'update']);
    Route::delete('/extracurricular/{id}', [ExtracurricularController::class, 'destroy']);
    Route::patch('/extracurricular/{id}/toggle-publish', [ExtracurricularController::class, 'togglePublish']);

    // Campus Life Management
    Route::get('/campus-life', [CampusLifeController::class, 'index']);
    Route::post('/campus-life', [CampusLifeController::class, 'store']);
    Route::get('/campus-life/{id}', [CampusLifeController::class, 'show']);
    Route::put('/campus-life/{id}', [CampusLifeController::class, 'update']);
    Route::delete('/campus-life/{id}', [CampusLifeController::class, 'destroy']);
    Route::patch('/campus-life/{id}/toggle-publish', [CampusLifeController::class, 'togglePublish']);

    // Media Library & Uploads
    Route::get('/media', [MediaController::class, 'index']);
    Route::post('/media/upload', [MediaController::class, 'upload']);
    Route::put('/media/{id}', [MediaController::class, 'update']);
    Route::delete('/media/{id}', [MediaController::class, 'destroy']);
    Route::post('/media/bulk-delete', [MediaController::class, 'bulkDelete']);
});

/*
|--------------------------------------------------------------------------
| Admin SPA / Panel View Routes
|--------------------------------------------------------------------------
*/
Route::get('/admin/login', function () {
    return view('admin');
})->name('admin.login');

Route::get('/admin/{any?}', function () {
    return view('admin');
})->where('any', '.*')->name('admin');
