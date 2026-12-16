<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\DrugTest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\LaboratoryResult;

class DrugTestController extends Controller {
    public function setDrugData(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                "alcool" => "required",
                "amphetamine" => "required", 
                "benzodiazepine" => "required",
                "cannabinoide" => "required",
                "opiace" => "required",
                "cocaine" => "required",
            ]);  
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide ".$v->errors()]);  
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();

        $d = DrugTest::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id, 
            "alcool" => ($r->input("alcool") != 'undefined' and $r->input('alcool') != null) ? $r->input("alcool") : null,
            "amphetamine" => ($r->input("amphetamine") != 'undefined' and $r->input('amphetamine') != null) ? $r->input("amphetamine") : null,
            "benzodiazepine" => ($r->input("benzodiazepine") != 'undefined' and $r->input('benzodiazepine') != null) ? $r->input("benzodiazepine") : null,
            "cannabinoide" => ($r->input("cannabinoide") != 'undefined' and $r->input('cannabinoide') != null) ? $r->input("cannabinoide") : null,
            "opiace" => ($r->input("opiace") != 'undefined' and $r->input('opiace') != null) ? $r->input("opiace") : null,
            "cocaine" => ($r->input("cocaine") != 'undefined' and $r->input('cocaine') != null) ? $r->input("cocaine") : null,
            "ketamine" => ($r->input("ketamine") != 'undefined' and $r->input('ketamine') != null) ? $r->input("ketamine") : null, 

            "methamphetamine" => ($r->input("methamphetamine") != 'undefined' and $r->input('methamphetamine') != null) ? $r->input("methamphetamine") : null, 
            "barbiluriques" => ($r->input("barbiluriques") != 'undefined' and $r->input('barbiluriques') != null) ? $r->input("barbiluriques") : null, 
            "phenyclidine" => ($r->input("phenyclidine") != 'undefined' and $r->input('phenyclidine') != null) ? $r->input("phenyclidine") : null, 
            "morphine" => ($r->input("morphine") != 'undefined' and $r->input('morphine') != null) ? $r->input("morphine") : null,  

            "user_id" => $r->input("user_id"),   
        ]);    
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
}
