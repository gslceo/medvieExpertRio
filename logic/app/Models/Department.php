<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Department extends Model {
    
    protected $fillable = [
        'label',
        'type',
        'user_id',
    ];
    public function user(){
        return $this->belongsTo(User::class); 
    }
    public function services(){
        return $this->hasMany(Service::class);
    }
    public function employees() {
        return $this->hasMany(Employee::class);
    }
    use HasFactory;
}
