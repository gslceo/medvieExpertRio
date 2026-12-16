<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Serologie extends Model
{
    protected $fillable = [
        "laboratory_result_id",
        "aghbs",
        "agp26",
        "crp",
        "achcv",
        "widal_th",
        "widal_to",
        "widal_comment_th", 
        "widal_comment_to", 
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
