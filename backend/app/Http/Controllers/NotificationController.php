<?php

namespace App\Http\Controllers;
use Illuminate\Notifications\DatabaseNotification;


use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class NotificationController extends Controller
{
    // Liste toutes les notifications (lues et non lues)
    public function index(Request $request)
    {
        $notifications = $request->user()->notifications()->latest()->get();
        return response()->json($notifications);
    }

    // Retourne le nombre de notifications non lues
    public function unreadCount(Request $request)
    {
        $count = $request->user()->unreadNotifications()->count();
        return response()->json(['count' => $count]);
    }


    // Récupère les notifications non lues et les marque comme lues
    public function unread(Request $request)
    {
        $notifications = $request->user()->unreadNotifications;
        $notifications->markAsRead();
        return response()->json($notifications);
    }

    // Marque toutes les notifications comme lues
    public function markAllRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();
        return response()->json(['message' => 'Notifications marquées comme lues']);
    }


    public function allNotifications()
{
    $user = Auth::user();

    // Vérifie si l'utilisateur est superviseur
    if ($user->role !== 'superviseur') {
        return response()->json(['error' => 'Non autorisé'], 403);
    }

    // Récupère toutes les notifications (de tous les utilisateurs)
    $notifications = DatabaseNotification::orderBy('created_at', 'desc')->get();

    return response()->json($notifications);
}
}
