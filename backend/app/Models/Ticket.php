<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Ticket extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'priority',
        'status',
        'user_id',
        'assigned_to',
        'call_id',
    ];

    // Créateur du ticket
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Agent assigné
    public function assignedAgent()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    // L'appel lié au ticket
    public function call()
    {
        return $this->belongsTo(Call::class);
    }

    public function assignedTo()
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
