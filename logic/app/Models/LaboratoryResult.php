<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LaboratoryResult extends Model {
    protected $fillable = [      
        "attached_file", 
        "comment",
        "sample_code", 
        "status",    
        "user_id",   
    ];  
    use HasFactory;
     public function customer() {   
        return $this->belongsTo(Customer::class); 
    } 
    public function hemato() {
        return $this->hasOne(Hematologie::class);
    }
    public function biochimie() {
        return $this->hasOne(Biochimie::class);
    }
    public function serologie() {
        return $this->hasOne(Serologie::class);
    }
    public function ionogramme() {
        return $this->hasOne(Ionogramme::class);
    } 
    public function coproculture() {
        return $this->hasOne(Coproculture::class);
    }
    public function urine() {
        return $this->hasOne(Urine::class); 
    }
    public function drugTest() {
        return $this->hasOne(DrugTest::class); 
    } 
    public function parasitologie() {
        return $this->hasOne(Parasitologie::class);
    }
    public function bloodParasitology() {
        return $this->hasOne(BloodParasitology::class);
    }
    public function ecbu() {
        return $this->hasOne(Ecbu::class);
    }
    public function hemostase() {
        return $this->hasOne(Hemostase::class);  
    }
    use HasFactory;
}
