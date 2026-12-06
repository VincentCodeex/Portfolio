<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('portfolio_media', function (Blueprint $table) {
            $table->id();
            $table->foreignId('portfolio_content_id')->nullable()->constrained('portfolio_contents')->onDelete('cascade')->index();
            $table->string('file_name');
            $table->string('file_path');
            $table->string('media_type')->index(); // 'image' or 'video'
            $table->string('mime_type')->nullable();
            $table->bigInteger('file_size')->default(0); // in bytes
            $table->text('caption')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_primary')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('portfolio_media');
    }
};

