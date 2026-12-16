<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Conclusion extends Model
{
    protected $fillable = [
        "motif",
        "comment",
        "customer_id",
        "conclusion",  
        "prevention_tips",
        "mr_general_state",   
        "mr_conclusion",
        "mr_recommandation",    
        "file",
        "printed",  
        "last_send_at",
        "last_send_by",
        "validated_at",
        "validator_id", 
        "user_id",   
        "snst_code",
    ];   
    public function lastSendBy() {
        return $this->belongsTo(User::class, "last_send_by", "id");
    }
    public function validator() {
        return $this->belongsTo(User::class, "validator_id", "id");
    }
    use HasFactory;
}
