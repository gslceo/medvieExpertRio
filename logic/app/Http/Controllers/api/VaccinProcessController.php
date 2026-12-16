<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Customer;
use App\Models\VaccinProcess;
use Illuminate\Support\Carbon;

class VaccinProcessController extends Controller {
    public function setVaccinData(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [ 
            "unit_penta" => "required",  
            //"first_dose_penta" => "required",  

            "unit_coq" => "required",  
            "unit_teta" => "required",  
            "unit_diph" => "required",  
            "unit_influ" => "required",   

            //"unit_typhoid" => "required",  
            //first_dose_typhoid" => "required",  

            "unit_meningite" => "required",  
            //"first_dose_meningite" => "required",  

            "unit_yf" => "required",  
            //"first_dose_yf" => "required",  

            "unit_bvac" => "required",  
            //"first_dose_bvac" => "required",     
    
            "customer_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
         
        $path = $r->file() ? $r->file('attached_file')->store('public/vaccin/'.$c->company_id.'/') : null; 
        $m = VaccinProcess::updateOrCreate(["id" => $r->input("vaccin_process_id")],[   
            "unit_penta" => $r->input("unit_penta"),      
            "first_dose_penta" => ($r->input("first_dose_penta") != 'null' && $r->input("first_dose_penta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_penta"))) : null,  
            "recall_first_penta" => ($r->input("recall_first_penta") != 'null' && $r->input("recall_first_penta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_penta"))) : null,  
            "recall_second_penta" => ($r->input("recall_second_penta") != 'null' && $r->input("recall_second_penta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_penta"))) : null,  
            "comment_penta" => $r->input("commment_penta"),  

            "unit_coq" => $r->input("unit_coq"),     
            "first_dose_coq" => ($r->input("first_dose_coq") != 'null' && $r->input("first_dose_coq") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_coq"))) : null,  
            "recall_first_coq" => ($r->input("recall_first_coq") != 'null' && $r->input("recall_first_coq") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_coq"))) : null,  
            "recall_second_coq" => ($r->input("recall_second_coq") != 'null' && $r->input("recall_second_coq") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_coq"))) : null,  
            "comment_coq" => $r->input("commment_coq"),     

            "unit_teta" => $r->input("unit_teta"),  
            "first_dose_teta" => ($r->input("first_dose_teta") != 'null' && $r->input("first_dose_teta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_teta"))) : null,  
            "recall_first_teta" => ($r->input("recall_first_teta") != 'null' && $r->input("recall_first_teta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_teta"))) : null,  
            "recall_second_teta" => ($r->input("recall_second_teta") != 'null' && $r->input("recall_second_teta") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_teta"))) : null,  
            "comment_teta" => $r->input("commment_teta"),  

            "unit_diph" => $r->input("unit_diph"),  
            "first_dose_diph" => ($r->input("first_dose_diph") != 'null' && $r->input("first_dose_diph") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_diph"))) : null,  
            "recall_first_diph" => ($r->input("recall_first_diph") != 'null' && $r->input("recall_first_diph") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_diph"))) : null,  
            "recall_second_diph" => ($r->input("recall_second_diph") != 'null' && $r->input("recall_second_diph") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_diph"))) : null,  
            "comment_diph" => $r->input("commment_diph"), 

            "unit_influ" => $r->input("unit_influ"),  
            "first_dose_influ" => ($r->input("first_dose_influ") != 'null' && $r->input("first_dose_influ") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_influ"))) : null,  
            "recall_first_influ" => ($r->input("recall_first_influ") != 'null' && $r->input("recall_first_influ") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_influ"))) : null,  
            "recall_second_influ" => ($r->input("recall_second_influ") != 'null' && $r->input("recall_second_influ") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_influ"))) : null,  
            "comment_influ" => $r->input("commment_influ"), 
 
            "unit_typhoid" => $r->input("unit_typhoid"),  
            "first_dose_typhoid" => ($r->input("first_dose_typhoid") != 'null' && $r->input("first_dose_typhoid") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_typhoid"))) : null,  
            "recall_first_typhoid" => ($r->input("recall_first_typhoid") != 'null' && $r->input("recall_first_typhoid") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_typhoid"))) : null,  
            "recall_second_typhoid" => ($r->input("recall_second_typhoid") != 'null' && $r->input("recall_second_typhoid") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_typhoid"))) : null,  
            "comment_typhoid" => $r->input("commment_typhoid"),  

            "unit_meningite" => $r->input("unit_meningite"),   
            "first_dose_meningite" => ($r->input("first_dose_meningite") != 'null' && $r->input("first_dose_meningite") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_meningite"))) : null,  
            "recall_first_meningite" => ($r->input("recall_first_meningite") != 'null' && $r->input("recall_first_meningite") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_meningite"))) : null,  
            "recall_second_meningite" => ($r->input("recall_second_meningite") != 'null' && $r->input("recall_second_meningite") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_meningite"))) : null,  
            "comment_meningite" => $r->input("commment_meningite"),   
            
            "unit_yf" => $r->input("unit_yf"),  
            "first_dose_yf" => ($r->input("first_dose_yf") != 'null' && $r->input("first_dose_yf") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_yf"))) : null,  
            "recall_first_yf" => ($r->input("recall_first_yf") != 'null' && $r->input("recall_first_yf") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_yf"))) : null,  
            "recall_second_yf" => ($r->input("recall_second_yf") != 'null' && $r->input("recall_second_yf") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_yf"))) : null,  
            "comment_yf" => $r->input("commment_yf"),  

            "unit_bvac" => $r->input("unit_bvac"),  
            "first_dose_bvac" => ($r->input("first_dose_bvac") != 'null' && $r->input("first_dose_bvac") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("first_dose_bvac"))) : null,  
            "recall_first_bvac" => ($r->input("recall_first_bvac") != 'null' && $r->input("recall_first_bvac") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_first_bvac"))) : null,  
            "recall_second_bvac" => ($r->input("recall_second_bvac") != 'null' && $r->input("recall_second_bvac") != 'undefined') ? Carbon::createFromTimestamp(strtotime($r->input("recall_second_bvac"))) : null,  
            "comment_bvac" => $r->input("commment_bvac"), 

            "attached_file" => $path,  
            "user_id" => $r->input("user_id") 
        ]);    
        $c->vaccin_process_id = $m->id;
        $c->save();    
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    }
    public function addVaccin(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [ 
            "label" => "required",  
            "customer_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        $path = $r->file() ? $r->file('attached_file')->store('public/vaccin/'.$c->company_id.'/') : null; 
        $data = $r->all();
        if( $path!=null)
            $data['attached_file'] = $path;
        if($r->has('first_dose') && strlen($r->input("first_dose")) > 0 )
            $data['first_dose'] = Carbon::createFromTimestamp(strtotime($r->input("first_dose")));
        if($r->has('recall_first') && strlen($r->input("recall_first")) > 0)
            $data['recall_first'] = Carbon::createFromTimestamp(strtotime($r->input("recall_first")));
        if($r->has('recall_second') && strlen($r->input("recall_second")) > 0)
            $data['recall_second'] = Carbon::createFromTimestamp(strtotime($r->input("recall_second")));
        if($r->has("other_label"))
            $data['label'] = $r->input("other_label"); 
        $data['type'] = "new";
        VaccinProcess::create($data); 
        $c->save();    
        return response()->json(["status" => 200, 'message' => "Le vaccin à été enregistré"]); 
    }
    public function editVaccin(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [ 
            "label" => "required",  
            "vaccin_process_id",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
        if(($v = VaccinProcess::find($r->input("vaccin_process_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Vaccination introuvable"]);
        //$path = $r->file() ? $r->file('attached_file')->store('public/vaccin/'.$c->company_id.'/') : null; 
        $data = $r->all();
        //if( $path!=null)
            //$data['attached_file'] = $path;
        if($r->has('first_dose') && strlen($r->input("first_dose")) > 0 )
            $data['first_dose'] = Carbon::createFromTimestamp(strtotime($r->input("first_dose")));
        else
            $data['first_dose'] = null;
        if($r->has('recall_first') && strlen($r->input("recall_first")) > 0)
            $data['recall_first'] = Carbon::createFromTimestamp(strtotime($r->input("recall_first")));
        else
            $data['recall_first'] = null;
        if($r->has('recall_second') && strlen($r->input("recall_second")) > 0)
            $data['recall_second'] = Carbon::createFromTimestamp(strtotime($r->input("recall_second"))) ;
        else
            $data['recall_second'] = null;
        if($r->has("other_label"))
            $data['label'] = $r->input("other_label"); 
        $data['type'] = "new";
        $v->update($data);  
        return response()->json(["status" => 200, 'message' => "Le vaccin à été modifié"]); 
    }
}
