<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\BroadcastMessage;

class TicketStatusNotification extends Notification
{
    use Queueable;

    public $ticket;
    public $type;

    public function __construct($ticket, $type = 'created')
    {
        $this->ticket = $ticket;
        $this->type = $type;
    }

    public function via($notifiable)
    {
        return ['database', 'broadcast'];  
    }

    public function toDatabase($notifiable)
    {
        return [
            'ticket_id' => $this->ticket->id,
            'title' => $this->ticket->title,
            'status' => $this->ticket->status,
            'message' => $this->type === 'created'
                ? 'Nouveau ticket créé'
                : 'Ticket mis à jour ou résolu',
        ];
    }

    public function toBroadcast($notifiable)
    {
        return new BroadcastMessage($this->toDatabase($notifiable));
    }

    public function toArray($notifiable)
    {
        return $this->toDatabase($notifiable);
    }
}
