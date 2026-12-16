<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Hematologie extends Model
{
    protected $fillable = [
        "laboratory_result_id",
        "gb",
        "gr",
        "hemoglobine",
        "hematocrite",
        "plaquette",
        "groupe",
        "rhesus",
        "vgm",
        "tcmh",
        "hba1c",
        "ccmh",
        "granulocytes",
        "monocytes",
        "lymphocytes",   
        "user_id",
    ];
    public function laboratoryResult() {
        return $this->belongsTo(LaboratoryResult::class);
    }
    public function user() {
        return $this->belongsTo(User::class);
    }
    use HasFactory;
}
