<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BillCustomer extends Model {
    protected $fillable = [
        "bill_id",
        "customer_id",
        "category",
        "reason"
    ];
    public function bill() {
        return $this->belongsTo(Bill::class); 
    } 
    public function customer() {
        return $this->belongsTo(Customer::class);  
    }
    use HasFactory;
}
