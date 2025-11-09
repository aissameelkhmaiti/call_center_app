<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Call extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'client_name',
        'client_phone',
        'status',
        'notes',
        'start_time',
        'end_time',
    ];

    protected $casts = [
        'start_time' => 'datetime',
        'end_time' => 'datetime',
    ];

    // Relation avec l'agent ayant créé l'appel
    public function user()
    {
        return $this->belongsTo(User::class);
    }

  
   public function ticket()
{
    return $this->hasOne(Ticket::class);
}
}
