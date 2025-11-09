<?php 

namespace App\Exports;

use App\Models\Call;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings; 
class CallsExport implements FromCollection
{
    public function collection()
    {
        return Call::all();
    }
}
