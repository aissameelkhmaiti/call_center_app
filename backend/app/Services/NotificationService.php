<?php
namespace App\Services;

use App\Models\User;
use App\Notifications\TicketStatusNotification;
use Illuminate\Support\Facades\Notification;

class NotificationService
{
    public function notifyTicketCreation($ticket)
    {
        $superviseurs = User::where('role', 'superviseur')->get();

        Notification::send($superviseurs, new TicketStatusNotification($ticket, 'created'));
    }

    public function notifyTicketUpdate($ticket)
    {
        $superviseurs = User::where('role', 'superviseur')->get();

        Notification::send($superviseurs, new TicketStatusNotification($ticket, 'updated'));
    }
}
