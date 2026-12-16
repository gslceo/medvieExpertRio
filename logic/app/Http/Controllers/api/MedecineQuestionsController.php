<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\MedecineQuestions;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Carbon;
use App\Models\User;
use Illuminate\Support\Facades\Storage;

class MedecineQuestionsController extends Controller { 

public function __construct(){      
        //sleep(52);                   
        if(!Auth::Check())        
            return response()->json(['status' => 600,  'message' => 'session inexistante']);   
    }      
    public function setMedicalCheck(Request $r){
        if(!$r->has('user_id'))
            return response()->json(['status' => 600,  'message' => 'Demande incomplete']); 
        if(!Auth::check() || Auth::user()->id != $r->input('user_id')) 
            return response()->json(['status' => 601,  'message' => 'Accès interdit']);

        $valid = Validator::make($r->all(), [
               'user_id' => "required",   
               'customer_id'  => "required",
        ]);
        if($valid->fails())
            return response()->json(['status' => 300,  'message' => 'Erreur de validation des données '.$valid->errors()]);
        //if(true)
            //return response()->json(['status' => 300, 'message' => "Aucune valeur possible"]); 
        $u = Customer::find($r->input('customer_id'));
        if ($u->medecine_questions_id==null) {    
        $mq = MedecineQuestions::create([
            "form_type" => $r->input("form_type"), 
            "user_id" => $r->input("user_id"),  
            "customer_id"  => $r->input("customer_id"),
        ]); 
        foreach($r->all() as $k => $v) {
            if(str_contains($k ,"date") || str_contains($k ,"Date"))
                $mq->$k = $v == 'null' ? null : Carbon::createFromTimestamp(strtotime($v));
            else     
                $mq->$k = ($v == 'null' || $v == 'undefined') ? null : $v;
        } 
        $mq->save();
        $u->medecine_questions_id = $mq->id;            
        $u->save();
        return response()->json(['status' => 200,  'message' => 'Questionnaire enregistré']);         
    }else{   
            $qq = MedecineQuestions::find($u->medecine_questions_id);  
            foreach($r->all() as $k => $v) {      
                //if (!empty($v)) { 
                    if(str_contains($k ,"date") || str_contains($k ,"Date"))
                        $qq->$k = $v == 'null' ? null : Carbon::createFromTimestamp(strtotime($v));
                    else    
                        $qq->$k = ($v == 'null' || $v == 'undefined') ? null : $v;
                //}
            }            
            $qq->save();
            return response()->json(['status' => 200,  'message' => 'Questionnaire enregistré']);         
        }   
    } 
    public function setSignature(Request $r){
        if(!Auth::check() || Auth::user()->id != $r->input('user_id'))
            return response()->json(['status' => 601,  'message' => 'Accès interdit']);
        $valid = Validator::make($r->all(), [
               "signature" => "required",
               'user_id' => "required",  
               'customer_id'  => "required",
        ]);
        if($valid->fails())
            return response()->json(['status' => 300,  'message' => 'Erreur de validation des données '.$valid->errors()]);
        
        if(($u = Customer::find($r->input('customer_id'))) == null)
            return response()->json(['status' => 404, 'message' => "Patient introuvable"]);

        $image_parts = explode(";base64,", $r->input('signature')); 
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];   

        $image_base64 = base64_decode($image_parts[1]); 
        $fileName = uniqid() . '.png';

        $path = "public/sign/".$u->id."/".$fileName;   
        $fileStored = Storage::put($path, $image_base64);     
        if($fileStored!=1)                 
                return response()->json(['status' => 500, 'message' => 'Impossible de charger la signature']); 
        
        if(($check = MedecineQuestions::find($u->medecine_questions_id)) != null) {
            $check->fill([         
                "form_type" => $r->input("form_type"),
                'user_id' => $r->input("user_id"),  
                'customer_id'  => $r->input("customer_id"),
                "signature" => $path,
                        ]);  
                $check->save();        
        }else{
            $mq = MedecineQuestions::create([
                    "form_type" => $r->input("form_type"),
                    'user_id' => $r->input("user_id"),  
                    'customer_id'  => $r->input("customer_id"),
                    "signature" => $path,
                ]);  
            $u->medecine_questions_id = $mq->id;            
            $u->save();
        }
        return response()->json(['status' => 200,  'message' => 'Questionnaire signé et enregistré']);         
    }  
    public function setSignatureNv(Request $r){
        if(!Auth::check() || Auth::user()->id != $r->input('user_id'))
            return response()->json(['status' => 601,  'message' => 'Accès interdit']);
        $valid = Validator::make($r->all(), [
               "signature" => "required",
               'user_id' => "required",  
               'customer_id'  => "required",
        ]);
        if($valid->fails())
            return response()->json(['status' => 300,  'message' => 'Erreur de validation des données '.$valid->errors()]);
        
        if(($u = Customer::find($r->input('customer_id'))) == null)
            return response()->json(['status' => 404, 'message' => "Patient introuvable"]);

        $image_parts = explode(";base64,", $r->input('signature')); 
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];   

        $image_base64 = base64_decode($image_parts[1]); 
        $fileName = uniqid() . '.png';

        $path = "public/sign_nv/".$u->id."/".$fileName;   
        $fileStored = Storage::put($path, $image_base64);     
        if($fileStored!=1)                 
                return response()->json(['status' => 500, 'message' => 'Impossible de charger la signature']); 

        if(($check = MedecineQuestions::find($u->medecine_questions_id)) != null) {
            $check->fill([         
                "form_type" => $r->input("form_type"),
                'user_id' => $r->input("user_id"),  
                'customer_id'  => $r->input("customer_id"),
                "signaturenv" => $path,
                        ]);  
                $check->save();        
        }else{
            $mq = MedecineQuestions::create([
                    "form_type" => $r->input("form_type"),
                    'user_id' => $r->input("user_id"),  
                    'customer_id'  => $r->input("customer_id"), 
                    "signaturenv" => $path,
                ]);  
            $u->medecine_questions_id = $mq->id;            
            $u->save();
        }
        return response()->json(['status' => 200,  'message' => 'Questionnaire signé et enregistré']);         
    }  

    public function getQuestionnaireByCandidat($cid , $aid){                    
        if(!Auth::check() || Auth::user()->id != $aid)               
            return response()->json(['status' => 601,  'message' => 'Accès interdit']);
        return response()->json(['status' => 200,  'questionnaire' => MedecineQuestions::where('id',  $cid)->first()]);
    } 
}        