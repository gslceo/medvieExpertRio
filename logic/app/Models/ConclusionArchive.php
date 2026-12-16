<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConclusionArchive extends Model
{
    protected $fillable = [
        "motif",
        "comment",
        "conclusion_id",
        "customer_archive_id",
        "conclusion",     
        "prevention_tips",
        "mr_general_state",      
        "mr_conclusion",
        "mr_recommandation",    
        "id_file",
        "file",
        "printed",   
        "last_send_at",
        "last_send_by",
        "validated_at",
        "validator_id", 
        "user_id",   
    ];   
    public function lastSendBy() {
        return $this->belongsTo(User::class, "last_send_by", "id");
    }
    public function validator() {
        return $this->belongsTo(User::class, "validator_id", "id");
    }

    use HasFactory;
}
