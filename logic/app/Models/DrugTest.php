<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DrugTest extends Model
{
    protected $fillable = [
        "comment",
        "attached_file", 
        "laboratory_result_id", 
        "alcool",
        "amphetamine", 
        "benzodiazepine",
        "cannabinoide",
        "opiace",
        "cocaine",    
        "ketamine", 
        "methamphetamine",
        "barbiluriques",
        "phenyclidine", 
        "morphine",     
        "user_id",
    ]; 
    use HasFactory;  
}
