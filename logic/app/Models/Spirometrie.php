<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Spirometrie extends Model {
    protected $fillable = [
        "file",
        "status",
        "comment",
        "user_id"
    ];
    use HasFactory;
}
