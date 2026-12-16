<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ionogramme extends Model
{
    protected $fillable = [
        "laboratory_result_id",
        "calcium",
        "magnesium",
        "chlore",
        "potassium",
        "sodium", 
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
