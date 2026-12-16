<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ImResult extends Model
{
    protected $fillable = [
        "result",
        "conclusion",   
        "image_file",
        "status",   
        "user_id",
        "last_modified_user_id",
    ];
    use HasFactory;
}
