<?php


namespace App\Services;

use App\Repositories\Interfaces\CallRepositoryInterface;

class CallService
{
    protected $callRepository;

    public function __construct(CallRepositoryInterface $callRepository)
    {
        $this->callRepository = $callRepository;
    }

    public function getAllCalls()
    {
        return $this->callRepository->all();
    }
    public function getCallsByUserId($userId)
{
    return $this->callRepository->findByUserId($userId);
}

    public function getCallById($id)
    {
        return $this->callRepository->find($id);
    }

    public function createCall(array $data)
    {
        return $this->callRepository->create($data);
    }

    public function updateCall($id, array $data)
    {
        return $this->callRepository->update($id, $data);
    }

    public function deleteCall($id)
    {
        return $this->callRepository->delete($id);
    }
}