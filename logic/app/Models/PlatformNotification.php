<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlatformNotification extends Model
{
    protected $fillable = [
        "type",
        "status",
        "customer_id",
        "mobile", 
        "email",
        "content",   
        "sent_at",
    ];
    use HasFactory;
}
