<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CallController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\NotificationController;

use App\Http\Controllers\ExportController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Ce fichier contient toutes les routes API de l'application. Ces routes
| sont automatiquement chargées par le RouteServiceProvider et sont
| toutes assignées au groupe middleware "api".
|
*/

// Authentification (public)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);



// Routes accessibles aux utilisateurs authentifiés
Route::middleware('auth:api')->group(function () {

    // Infos utilisateur
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Gestion des utilisateurs
    Route::get('/agents', [AuthController::class, 'fetchAgentByRole']);
    Route::get('/users/{id}', [AuthController::class, 'getUserById']);
    Route::put('/users/{id}', [AuthController::class, 'update']);
    Route::delete('/users/{id}', [AuthController::class, 'deleteUser']);

    // Appels - accessible à tous les utilisateurs
    Route::get('/calls', [CallController::class, 'index']);
    Route::get('/calls/{id}', [CallController::class, 'show']);

    // Tickets - accessible à tous les utilisateurs
    Route::get('/tickets', [TicketController::class, 'index']);
    Route::get('/tickets/{id}', [TicketController::class, 'show']);

    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/all', [NotificationController::class, 'allNotifications']);
    Route::get('/notifications/unread', [NotificationController::class, 'unread']);
    Route::get('/notifications/unread-count', [NotificationController::class, 'unreadCount']);
    Route::post('/notifications/mark-read', [NotificationController::class, 'markAllRead']);



    Route::get('/export/calls', [ExportController::class, 'exportCalls']);
    Route::get('/export/tickets', [ExportController::class, 'exportTickets']);
    Route::get('/export/users', [ExportController::class, 'exportUsers']);

});

// Routes réservées aux agents uniquement
Route::middleware(['auth:api', 'agent'])->group(function () {

    // Gestion des appels
    Route::post('/calls', [CallController::class, 'store']);
    Route::get('/calls/mycalls/me', [CallController::class, 'getMyCalls']);
    Route::put('/calls/{id}', [CallController::class, 'update']);
    Route::delete('/calls/{id}', [CallController::class, 'destroy']);

    // Gestion des tickets
    Route::get('/my-tickets', [TicketController::class, 'myTickets']);
    Route::post('/tickets', [TicketController::class, 'store']);
    Route::put('/tickets/{id}', [TicketController::class, 'update']);
    Route::delete('/tickets/{id}', [TicketController::class, 'destroy']);
});

// Route pour tester l'utilisateur connecté avec Sanctum
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
