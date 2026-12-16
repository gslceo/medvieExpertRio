<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'label', 
        'department_id',
        'user_id',
    ];
    public function department(){
        return $this->belongsTo(Department::class);
    }
    public function medicalItems() {
        return $this->hasMany(MedicalItem::class);    
    } 
    use HasFactory;
}
