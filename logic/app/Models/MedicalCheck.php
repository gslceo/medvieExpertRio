<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MedicalCheck extends Model {
    protected $fillable = [
        "attached_file",
        "comment",
        "user_id",
    ];
    public function user() {
        return $this->belongsTo(User::class);
    }
    public function customer() {
        return $this->belongsTo(Customer::class);
    }
    use HasFactory;
}
