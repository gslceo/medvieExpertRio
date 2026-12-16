<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model {
    protected $fillable = [
        "firstname",
        "lastname",
        "mobile",
        "email",
        "job", 
        "photo",  
        "matricule",
        "department_id",  
        "user_id",
    ];
    public function department() {
        return $this->belongsTo(Department::class);
    }
    use HasFactory;
}
