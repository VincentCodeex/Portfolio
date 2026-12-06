<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

if (!function_exists('mb_strimwidth')) {
    function mb_strimwidth(?string $string, int $start, int $width, string $trimmarker = '', ?string $encoding = null): string {
        $string = (string) $string;
        $len = function_exists('mb_strlen') ? mb_strlen($string, $encoding ?? 'UTF-8') : strlen($string);
        if ($len <= $width) {
            return function_exists('mb_substr') ? (string) mb_substr($string, $start, null, $encoding ?? 'UTF-8') : substr($string, $start);
        }
        $markerLen = function_exists('mb_strlen') ? mb_strlen($trimmarker, $encoding ?? 'UTF-8') : strlen($trimmarker);
        if ($width < $markerLen) {
            return function_exists('mb_substr') ? (string) mb_substr($string, $start, $width, $encoding ?? 'UTF-8') : substr($string, $start, $width);
        }
        $sub = function_exists('mb_substr') 
            ? (string) mb_substr($string, $start, $width - $markerLen, $encoding ?? 'UTF-8') 
            : substr($string, $start, $width - $markerLen);
        return $sub . $trimmarker;
    }
}

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');
        $middleware->alias([
            'admin' => \App\Http\Middleware\EnsureAdmin::class,
        ]);
        $middleware->validateCsrfTokens(except: [
            'api/*',
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
