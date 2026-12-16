<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model {
    protected $fillable = [
        "company_id",
        "reason",
        "candidates_count",
        "date",
        "priority",
        "user_id",
    ];
    public function user() {
        return $this->belongsTo(User::class);
    }
    public function company() {
        return $this->belongsTo(Company::class);
    }
    use HasFactory;
}
