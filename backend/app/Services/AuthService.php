<?php

namespace App\Services;

use App\Repositories\Interfaces\UserRepositoryInterface;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Validation\ValidationException;

class AuthService
{
    private $userRepository;

    public function __construct(UserRepositoryInterface $userRepository)
    {
        $this->userRepository = $userRepository;
    }

    public function register(array $data): array
    {
        $data['password'] = bcrypt($data['password']);
        $user = $this->userRepository->create($data);
        $token = JWTAuth::fromUser($user);

        return compact('user', 'token');
    }

    public function login(array $credentials): array
    {
        if (!$token = auth()->attempt($credentials)) {
            throw ValidationException::withMessages([
                'email' => ['Identifiants incorrects.']
            ]);
        }

        return [
            'user'  => auth()->user(),
            'token' => $token,
        ];
    }

    public function me()
    {
        return auth()->user();
    }

    public function logout(): void
    {
        auth()->logout();
    }

    public function getById(int $id)
    {
        return $this->userRepository->findById($id);
    }

    public function update(int $id, array $data)
    {
        if (isset($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        }
        return $this->userRepository->update($id, $data);
    }

    public function delete(int $id): bool
    {
        return $this->userRepository->delete($id);
    }
    public function fetchAgentsByRole(string $role)
{
    return $this->userRepository->findByRole($role);
}
}
