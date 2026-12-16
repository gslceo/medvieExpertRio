<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Biochimie extends Model
{
    protected $fillable = [
        "laboratory_result_id",
        "glycemie",
        "uree",
        "creatinemie",
        "cholesterol_t",
        "cholesterol_hdl",
        "cholesterol_ldl",
        "triglyceride", 
        "gamma_gt",
        "au",
        "got",
        "gpt",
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
