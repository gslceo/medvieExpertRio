<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AudioTest extends Model
{
    protected $fillable = [
        "comment",
        "attached_file", 
        "hcleft",
        "hcright",
        "user_id",
    ];
    use HasFactory;
}
