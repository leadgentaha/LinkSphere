<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Person extends Model
{
    protected $fillable = [
        'uuid',
        'name',
        'nickname',
        'gender',
        'birthday',
        'profile_picture',
        'phone',
        'email',
        'address',
        'city',
        'website',
        'facebook',
        'instagram',
        'linkedin',
        'x',
        'tiktok',
        'snapchat',
        'telegram',
        'discord',
        'github',
        'whatsapp',
        'categories',
        'tags',
        'is_favorite',
        'relationship_strength',
        'relationship_type',
        'notes',
        'custom_fields',
    ];

    protected $casts = [
        'categories' => 'array',
        'tags' => 'array',
        'notes' => 'array',
        'custom_fields' => 'array',
        'is_favorite' => 'boolean',
        'birthday' => 'date',
    ];

    public function relationshipsFrom(): HasMany
    {
        return $this->hasMany(Relationship::class, 'person_from_id');
    }

    public function relationshipsTo(): HasMany
    {
        return $this->hasMany(Relationship::class, 'person_to_id');
    }

    public function connectedPeople(): BelongsToMany
    {
        return $this->belongsToMany(
            Person::class,
            'relationships',
            'person_from_id',
            'person_to_id'
        );
    }
}
