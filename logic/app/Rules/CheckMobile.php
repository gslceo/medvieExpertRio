<?php

namespace App\Rules;

use Illuminate\Contracts\Validation\Rule;
use App\Models\User;
use App\Helpers\PhoneHelper;

class CheckMobile implements Rule
{
    /**
     * Create a new rule instance.
     *
     * @return void
     */
    public function __construct() { 
        //
    }
    /**
     * Determine if the validation rule passes.
     *
     * @param  string  $attribute
     * @param  mixed  $value
     * @return bool
     */
    public function passes($attribute, $value) {
        $ph = new PhoneHelper(); 
        $rphone = $ph->getWellFormated($value, '224');
        $user = User::where('mobile', '=', $rphone);
        if(!$user->exists()){    
            if(strlen($value)>8 and preg_match("/^[0-9]{9}$/", substr($value, strlen($value)-9))){
                if((substr($value, 0, 4)=='+224') and strlen($value)==13){   
                    return true;  
                }  
                if((substr($value, 0, 5)=='00224') and strlen($value)==14){
                    return true;
                }     
                if(strlen($value)==9){   
                    return true;  
                }
                return false;
            }else{      
                return false;
            }
        }else{
            return false; 
        }
    }
    /**
     * Get the validation error message.
     *
     * @return string
     */
    public function message() { 
        return 'Numéro de téléphone incorrecte ou déja existant. Veuillez verifier';
    }
}
