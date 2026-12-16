<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Company extends Model {

    protected $fillable = [ 
        'label',
        'short_name',
        'address', 
        'telephone',
        "email",
        "email_1",
        "activity",
        "email_2",
        "email_3",
        "email_4",
        "email_5",
        'status',
        "last_broadcast_date",
        'protocole', 
        "snst_company_id"
    ];
    public function customers() {
        return $this->hasMany(Customer::class);
    }
    use HasFactory;
}
