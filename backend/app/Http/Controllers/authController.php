<?php

namespace App\Http\Controllers;

use App\Services\AuthService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;

class AuthController extends Controller
{
    private $authService;

    public function __construct(AuthService $authService)
    {
        $this->authService = $authService;
    }

    public function register(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'role'     => 'required|in:agent,superviseur',
            
        ]);

        $result = $this->authService->register($data);
        return response()->json($result, 201);
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        $result = $this->authService->login($credentials);
        return response()->json($result);
    }

    public function me()
    {
        return response()->json($this->authService->me());
    }

    public function logout()
    {
        $this->authService->logout();
        return response()->json(['message' => 'Déconnexion réussie']);
    }

    public function fetchAgentByRole(Request $request)
    {
        $data = $request->validate([
            'role' => 'required|in:agent,superviseur',
        ]);

        $agents = $this->authService->fetchAgentsByRole($data['role']);

        return response()->json($agents);
    }

    // --- Nouvelle méthode pour récupérer un agent par son ID ---
    public function getById($id)
    {
        $agent = $this->authService->getById((int)$id);

        if (!$agent) {
            return response()->json(['message' => 'Agent non trouvé'], 404);
        }

        return response()->json($agent);
    }

    // --- Mise à jour d'un agent ---
    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'name'     => 'sometimes|required|string',
            'email'    => "sometimes|required|email|unique:users,email,$id",
            'password' => 'sometimes|min:6',
            'role'     => 'sometimes|in:agent,superviseur',
           
        ]);

        $agent = $this->authService->update((int)$id, $data);

        if (!$agent) {
            return response()->json(['message' => 'Agent non trouvé ou mise à jour impossible'], 404);
        }

        return response()->json($agent);
    }

    // --- Suppression d'un agent ---
    public function delete($id)
    {
        $deleted = $this->authService->delete((int)$id);

        if (!$deleted) {
            return response()->json(['message' => 'Agent non trouvé ou suppression impossible'], 404);
        }

        return response()->json(['message' => 'Agent supprimé avec succès']);
    }


        public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $status = Password::sendResetLink($request->only('email'));

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => 'Email de réinitialisation envoyé avec succès.']);
        }

        return response()->json(['message' => __($status)], 400);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'token' => 'required|string',
            'password' => 'required|min:6|confirmed',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->password = bcrypt($password);
                $user->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json(['message' => 'Mot de passe réinitialisé avec succès.']);
        }

        return response()->json(['message' => __($status)], 400);
    }
}
