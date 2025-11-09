<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory;
    use Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'is_blocked',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    // JWT
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims()
    {
        return [];
    }

    // Rôles
    public function isAgent(): bool
    {
        return $this->role === 'agent';
    }

    public function isSuperviseur(): bool
    {
        return $this->role === 'superviseur';
    }

    // Relations

    // Appels créés
    public function calls()
    {
        return $this->hasMany(Call::class);
    }

    // Tickets créés par l'utilisateur
    public function tickets()
    {
        return $this->hasMany(Ticket::class, 'user_id');
    }

    // Tickets assignés à cet agent
    public function assignedTickets()
    {
        return $this->hasMany(Ticket::class, 'assigned_to');
    }


}
