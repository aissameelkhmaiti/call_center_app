<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;


class Notification extends Model
{
    use HasFactory;
       // Remplissables (fillable)
    protected $fillable = [
        'user_id',
        'type',
        'data',
        'read_at',
    ];

    // Cast JSON pour la colonne data
    protected $casts = [
        'data' => 'array',
        'read_at' => 'datetime',
    ];

    /**
     * Relation : Notification appartient à un utilisateur
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Indique si la notification est lue
     */
    public function isRead(): bool
    {
        return $this->read_at !== null;
    }
}
