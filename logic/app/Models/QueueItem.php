<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QueueItem extends Model {
    protected $fillable = [
        "customer_id",
        "user_id",
        "department_id",
    ];
    public function customer() {
        return $this->belongsTo(Customer::class);
    }
    public function user() {
        return $this->belongsTo(User::class); 
    }
    public function department() {
        return $this->belongsTo(Department::class);
    } 
    public function queueItemElements() {
        return $this->hasMany(QueueItemElements::class);
    }
    use HasFactory;
}
