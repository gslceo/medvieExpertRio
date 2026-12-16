<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Parasitologie extends Model {
    protected $fillable = [
        "laboratory_result_id",
        "aspect",
        "color",
        "result",
        "user_id",
    ]  ; 
    use HasFactory;
}
