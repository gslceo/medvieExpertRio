<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class VaccinProcess extends Model {
    protected $fillable = [     
        "attached_file",  

        "label",
        "unit",
        "first_dose", 
        "recall_first",    
        "recall_second",       
        "comment",      
        "type",
        "customer_id", 

        "unit_penta",
        "first_dose_penta",  
        "recall_first_penta",    
        "recall_second_penta",       
        "comment_penta",      

        "unit_coq",             
        "first_dose_coq",  
        "recall_first_coq",  
        "recall_second_coq",   
        "comment_coq",    
 
        "unit_teta",   
        "first_dose_teta",    
        "recall_first_teta",  
        "recall_second_teta",       
        "comment_teta",              
 
        "unit_diph",           
        "first_dose_diph",      
        "recall_first_diph",     
        "recall_second_diph", 
        "comment_diph",   

        "unit_influ",
        "first_dose_influ",
        "recall_first_influ",
        "recall_second_influ", 
        "comment_influ",

        "unit_typhoid", 
        "first_dose_typhoid",
        "recall_first_typhoid",
        "recall_second_typhoid", 
        "comment_typhoid",

        "unit_meningite", 
        "first_dose_meningite",
        "recall_first_meningite",
        "recall_second_meningite", 
        "comment_meningite",

        "unit_yf",
        "first_dose_yf", 
        "recall_first_yf",
        "recall_second_yf",
        "comment_yf", 

        "unit_bvac", 
        "first_dose_bvac", 
        "recall_first_bvac",
        "recall_second_bvac", 
        "comment_bvac",  

        "unit_bvac", 
        "first_dose_bvac", 
        "recall_first_bvac",
        "recall_second_bvac", 
        "comment_bvac",  

        "unit_ha", 
        "first_dose_ha", 
        "recall_first_ha",
        "recall_second_ha", 
        "comment_ha",  

        "unit_polio", 
        "first_dose_polio", 
        "recall_first_polio",
        "recall_second_polio", 
        "comment_polio",

        "unit_rgeole", 
        "first_dose_rgeole", 
        "recall_first_rgeole",
        "recall_second_rgeole", 
        "comment_rgeole", 
        
        "unit_varic", 
        "first_dose_varic", 
        "recall_first_varic",
        "recall_second_varic", 
        "comment_varic",
        "user_id",
    ];
    public function customer() {
        return $this->belongsTo(Customer::class);
    } 
    use HasFactory;
}
