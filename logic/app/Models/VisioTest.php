<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VisioTest extends Model
{
    protected $fillable = [
        "comment", 
        "attached_file", 
        'binocular',
        'leftsight',
        'rightsight', 
        'colorseeing',
        'blowtest',
        'peripheral',
        "user_id",

        'f_binocular',
        'f_leftsight',
        'f_rightsight',
    ];
    use HasFactory;
}
