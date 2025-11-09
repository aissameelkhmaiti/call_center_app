<?php

namespace App\Repositories\Interfaces;

use App\Models\User;

interface UserRepositoryInterface
{
    public function create(array $data): User;
    public function findByEmail(string $email): ?User;
    public function findById(int $id): ?User;
    public function findByRole(string $role): \Illuminate\Database\Eloquent\Collection;
    public function update(int $id, array $data): ?User;
    public function delete(int $id): bool;
}
