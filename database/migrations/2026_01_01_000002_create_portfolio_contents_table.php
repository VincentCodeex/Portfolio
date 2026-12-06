<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('portfolio_contents', function (Blueprint $table) {
            $table->id();
            $table->string('section')->index(); // 'education' or 'extracurricular'
            $table->string('title');
            $table->string('subtitle')->nullable(); // School / Institution / Tagline
            $table->string('academic_year')->nullable(); // "2024 — PRESENT" or event date
            $table->string('location')->nullable();
            $table->string('category')->nullable(); // "COLLEGE", "MOUNTAINEERING", etc.
            $table->text('description')->nullable();
            $table->json('highlights')->nullable(); // ["OOP in Java", "Database Systems", ...]
            $table->boolean('is_published')->default(true)->index();
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('portfolio_contents');
    }
};

