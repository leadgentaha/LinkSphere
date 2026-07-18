<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Relationship extends Model
{
    protected $fillable = [
        'uuid',
        'person_from_id',
        'person_to_id',
        'type',
        'strength',
        'notes',
    ];

    protected $casts = [
        'strength' => 'integer',
    ];

    public function personFrom(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'person_from_id');
    }

    public function personTo(): BelongsTo
    {
        return $this->belongsTo(Person::class, 'person_to_id');
    }
}
