<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class PortfolioMedia extends Model
{
    use HasFactory;

    protected $table = 'portfolio_media';

    protected $fillable = [
        'portfolio_content_id',
        'file_name',
        'file_path',
        'media_type',
        'mime_type',
        'file_size',
        'file_data',
        'caption',
        'sort_order',
        'is_primary',
    ];

    protected $hidden = ['file_data'];

    protected $casts = [
        'is_primary' => 'boolean',
        'sort_order' => 'integer',
        'file_size' => 'integer',
    ];

    protected $appends = ['url', 'formatted_size'];

    public function content(): BelongsTo
    {
        return $this->belongsTo(PortfolioContent::class, 'portfolio_content_id');
    }

    public function getUrlAttribute(): string
    {
        if (str_starts_with($this->file_path, 'http://') || str_starts_with($this->file_path, 'https://')) {
            return $this->file_path;
        }

        // Auto-restore persisted DB file_data onto disk if ephemeral storage reset
        if ($this->file_path && !Storage::disk('public')->exists($this->file_path) && !empty($this->file_data)) {
            $decoded = base64_decode($this->file_data, true);
            if ($decoded !== false) {
                Storage::disk('public')->makeDirectory(dirname($this->file_path));
                Storage::disk('public')->put($this->file_path, $decoded);
            }
        }

        // Return universal root-relative web path starting with /storage/
        // Works seamlessly across localhost:5500, localhost:8000, my-portfolio.test, and Render
        return '/storage/' . ltrim($this->file_path, '/');
    }

    public function getFormattedSizeAttribute(): string
    {
        $bytes = $this->file_size ?: 0;
        if ($bytes >= 1073741824) {
            return number_format($bytes / 1073741824, 2) . ' GB';
        } elseif ($bytes >= 1048576) {
            return number_format($bytes / 1048576, 2) . ' MB';
        } elseif ($bytes >= 1024) {
            return number_format($bytes / 1024, 2) . ' KB';
        } elseif ($bytes > 1) {
            return $bytes . ' bytes';
        } elseif ($bytes == 1) {
            return '1 byte';
        } else {
            return '0 bytes';
        }
    }

    protected static function boot()
    {
        parent::boot();

        // When a media record is deleted, delete the physical file from storage as well
        static::deleting(function ($media) {
            if ($media->file_path && !str_starts_with($media->file_path, 'http')) {
                Storage::disk('public')->delete($media->file_path);
            }
        });
    }
}

