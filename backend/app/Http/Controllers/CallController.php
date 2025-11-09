<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;

use App\Services\CallService;
use Illuminate\Http\Request;

class CallController extends Controller
{
    protected $callService;

    public function __construct(CallService $callService)
    {
        $this->callService = $callService;
    }

    public function index()
    {
        return response()->json($this->callService->getAllCalls());
    }
    public function getMyCalls()
{
    $userId = auth()->id();
    $calls = $this->callService->getCallsByUserId($userId);

    return response()->json($calls);
}

    public function show($id)
    {
        return response()->json($this->callService->getCallById($id));
    }

    public function store(Request $request)
{
    $data = $request->validate([
        'client_name' => 'required|string',
        'client_phone' => 'required|string',
        'start_time' => 'nullable|date',
        'end_time' => 'nullable|date|after_or_equal:start_time',
        'notes' => 'nullable|string',
       'status' => 'in:en_attente,en_cours,termine',
    ]);

    $data['user_id'] = auth()->id();

    return response()->json($this->callService->createCall($data), 201);
}
    public function update(Request $request, $id)


    {
        if (!Auth::user()->isAgent()) {
        return response()->json(['error' => 'Unauthorized'], 403);
    }
        $data = $request->validate([
            'client_name' => 'sometimes|string',
            'client_phone' => 'required|string',
            'time_start' => 'nullable|date',
            'time_end' => 'nullable|date|after_or_equal:time_start',
            'notes' => 'nullable|string',
        ]);

        return response()->json($this->callService->updateCall($id, $data));
    }

    public function destroy($id)
    {
        $this->callService->deleteCall($id);
        return response()->json(['message' => 'Call deleted']);
    }
}