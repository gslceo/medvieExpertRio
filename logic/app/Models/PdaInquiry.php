<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PdaInquiry extends Model {
    protected $fillable = [
        "bill_id",
        "status",
    ];
    public function bill(){
        return $this->belongsTo(Bill::class);
    }
    use HasFactory;
}
