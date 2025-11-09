<?php

namespace App\Http\Controllers;

use App\Services\TicketService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Notifications\TicketStatusNotification;
use Illuminate\Support\Facades\Notification;

class TicketController extends Controller
{
    protected $ticketService;

    public function __construct(TicketService $ticketService)
    {
        $this->ticketService = $ticketService;
    }

    public function index()
    {
        return response()->json($this->ticketService->getAll());
    }

    public function myTickets()
    {
        return response()->json(
            $this->ticketService->getByUserId(Auth::id())
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'priority' => 'in:basse,normale,haute,critique',
            'status' => 'in:ouvert,en cours,résolu,fermé',
            'call_id' => 'nullable|exists:calls,id',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $data['user_id'] = Auth::id();

        $ticket = $this->ticketService->create($data);

        $recipient = $ticket->assignedTo ?? Auth::user();

        if ($recipient) {
            Notification::send($recipient, new TicketStatusNotification($ticket, 'created'));
        }

        return response()->json($ticket, 201);
    }

    public function show($id)
    {
        return response()->json($this->ticketService->getById($id));
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'title' => 'sometimes|string',
            'description' => 'nullable|string',
            'priority' => 'in:basse,normale,haute,critique',
            'status' => 'in:ouvert,en cours,résolu,fermé',
        ]);

        $ticket = $this->ticketService->update($id, $data);

        // Notification mise à jour
        $recipient = $ticket->assigned_to ? $ticket->assignedTo : Auth::user();

        Notification::send($recipient, new TicketStatusNotification($ticket, 'updated'));

        return response()->json($ticket);
    }

    public function destroy($id)
    {
        $this->ticketService->delete($id);
        return response()->json(['message' => 'Ticket supprimé']);
    }
}
