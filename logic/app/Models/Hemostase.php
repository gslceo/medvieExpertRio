<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Hemostase extends Model{
    protected $fillable = [
        "prothrombine",
        "thromboplastine",
        "inr",
        "laboratory_result_id",
        "user_id",
    ];
    use HasFactory;
}
