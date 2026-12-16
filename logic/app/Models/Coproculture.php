<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Coproculture extends Model {
    protected $fillable = [
        "laboratory_result_id",
        "aspect",
        "leucocytes",
        "hematies", 
        "levures",
        "parasites",
        "others",
        "culture",
        "conclusion", 
        "user_id",
    ]; 
    public function laboratoryResult() {
        return $this->belongsTo(LaboratoryResult::class);
    }
    public function user() {
        return $this->belongsTo(User::class);
    }
    use HasFactory;
}
