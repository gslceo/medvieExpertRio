<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ecbu extends Model {
    protected $fillable = [
            "aspect",
            "color",         
            "leucocytes",  
            "hematies", 
            "epitheliales",
            "parasites",
            "gram",
            "levure", 
            "laboratory_result_id",
            "autres", 
            "user_id",
    ]; 
    use HasFactory;
}
