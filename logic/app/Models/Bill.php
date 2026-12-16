<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bill extends Model { 
    protected $fillable = [
        "total_amount",
        "user_id",
        "company_id", 
        "paid_amount",
        "status",
    ];
    public function user() {
        return $this->belongsTo(User::class); 
    }
    public function company() {
        return $this->belongsTo(Company::class);
    }
    public function billCustomers() { 
        return $this->hasMany(BillCustomer::class); 
    }
    use HasFactory;
}
