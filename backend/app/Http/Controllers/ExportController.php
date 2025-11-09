<?php

namespace App\Http\Controllers;

use App\Exports\CallsExport;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    public function exportCalls()
    {
        return Excel::download(new CallsExport, 'calls.xlsx');
    }
}
