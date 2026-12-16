<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ecg extends Model {
    protected $fillable = [
        "file",
        "comment",
        "user_id",
    ]; 
    public function user () {
        return $this->belongsTo(User::class);
    }
    use HasFactory;
}
 