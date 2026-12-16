<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QueueItemElements extends Model {
    protected $fillable = [
        "queue_item_id",
        "medical_item_id",
    ];
    public function queueItem(){ 
        return $this->belongsTo(QueueItem::class);
    }
    public function medicalItem(){
        return $this->belongsTo(MedicalItem::class);
    }  
    use HasFactory;
}
 