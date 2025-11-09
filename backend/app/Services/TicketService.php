<?php

namespace App\Services;

use App\Repositories\Interfaces\TicketRepositoryInterface;

class TicketService
{
    protected $ticketRepository;

    public function __construct(TicketRepositoryInterface $ticketRepository)
    {
        $this->ticketRepository = $ticketRepository;
    }

    public function getAll()
    {
        return $this->ticketRepository->all();
    }

    public function getById($id)
    {
        return $this->ticketRepository->find($id);
    }

    public function getByUserId($userId)
    {
        return $this->ticketRepository->findByUserId($userId);
    }

    public function create(array $data)
    {
        return $this->ticketRepository->create($data);
    }

    public function update($id, array $data)
    {
        return $this->ticketRepository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->ticketRepository->delete($id);
    }
}
