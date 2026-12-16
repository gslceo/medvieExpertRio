<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BloodParasitology extends Model
{
    protected $fillable = [
        "laboratory_result_id",
        "ge",
        "dp",
        "tdr",
        "user_id",
    ]; 
    use HasFactory;
}
