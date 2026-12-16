<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MedicalItem extends Model {
    protected $fillable = [ 
        'label',
        'base_price', 
        'service_id' 
    ];
    public function service(){
        return $this->belongsTo(Service::class);
    }  
    public function queueItemElement() {
        return $this->hasMany(QueueItemElements::class);
    }   
    public function billItems() {
        return $this->hasMany(BillItem::class);
    }
    use HasFactory;
}
