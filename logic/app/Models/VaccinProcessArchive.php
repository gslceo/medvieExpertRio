<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VaccinProcessArchive extends Model
{
    protected $fillable = [     
        "attached_file",  
        "label",
        "first_dose", 
        "recall_first",    
        "recall_second",       
        "comment",      
        "type",
        "customer_archive_id",  
        "user_id",
    ];
    public function customerArchive() { 
        return $this->belongsTo(CustomerArchive::class);  
    }
    use HasFactory;
}
