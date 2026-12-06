<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PortfolioContent extends Model
{
    use HasFactory;

    protected $table = 'portfolio_contents';

    protected $fillable = [
        'section',
        'title',
        'subtitle',
        'academic_year',
        'location',
        'category',
        'description',
        'highlights',
        'is_published',
        'sort_order',
    ];

    protected $casts = [
        'highlights' => 'array',
        'is_published' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function media(): HasMany
    {
        return $this->hasMany(PortfolioMedia::class, 'portfolio_content_id')
            ->orderBy('is_primary', 'desc')
            ->orderBy('sort_order', 'asc')
            ->orderBy('id', 'asc');
    }

    public function primaryMedia()
    {
        return $this->hasOne(PortfolioMedia::class, 'portfolio_content_id')
            ->where('is_primary', true)
            ->latestOfMany();
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    public function scopeEducation($query)
    {
        return $query->where('section', 'education');
    }

    public function scopeExtracurricular($query)
    {
        return $query->where('section', 'extracurricular');
    }

    public function scopeCampusLife($query)
    {
        return $query->where('section', 'campus_life');
    }
}

