<?php

namespace App\Repositories;

use App\Models\Call;
use App\Repositories\Interfaces\CallRepositoryInterface;

class CallRepository implements CallRepositoryInterface
{
    public function all()
    {
        return Call::all();
    }

    public function find($id)
    {
        return Call::findOrFail($id);
    }

    public function create(array $data)
    {
        return Call::create($data);
    }

    public function findByUserId($userId)
{
    return Call::where('user_id', $userId)->get();
}

    public function update($id, array $data)
    {
        $call = $this->find($id);
        $call->update($data);
        return $call;
    }

    public function delete($id)
    {
        return Call::destroy($id);
    }
}