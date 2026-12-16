<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\BilanPrescrit;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\MedicalCheck;
use App\Models\MedicalItem;
use App\Models\QueueItem;

class MedicalCheckController extends Controller {
    public function __construct() {
        if(!Auth::check()) {
            return response()->json(['status' => 500, "Session invalide"]);
        }
    }
    public function setMedicalCheck(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "attached_file*" => "required",
            "comment" => "required",  
            "customer_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/med/'.$c->company_id.'/') : null;
        $m = MedicalCheck::create([ 
            "comment" => $r->input("comment"),
            "attached_file" => $path, 
            "user_id" => $r->input("user_id")
        ]); 
        $c->medical_check_id = $m->id;
        $c->save(); 
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    } 
    public function getMedicalChecks($pid, $uid) {
        $m = MedicalCheck::where("customer_id", $pid)->with("user")->with("customer")->get();
        return response()->json(['status' => 200, "medicalChecks" => $m]);
    }
    public function setBilan(Request $r) {
        if(Validator::make($r->all(), [
            "user_id" => "required",
            "medical_check_id" => "required",
            "bilan" => "required",
        ])->fails())
            return response()->json(['status' => 400, "message" => "Formulaire invalide"]);
    
        if($r->input("bilan")!='' and $r->input("bilan")!="undefined") {
            $ar = explode(",", $r->input("bilan")); 
            foreach($ar as $item) {
                $bl = MedicalItem::find($item);  
                if($bl!=null) {  
                    BilanPrescrit::create([
                        "medical_check_id" => $r->input("medical_check_id"), 
                        "medical_exam_id" => $bl->id,
                        "user_id" => $r->input("user_id"),  
                    ]);  
                }  
            }
        }
        return response()->json(['status' => 200]); 
    }
    public function editMedicalCheck(Request $r) { 
        $v = Validator::make($r->all(), [
            "plaintes" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Formulaire invalide"]);
        $mc = MedicalCheck::find($r->id);
        if($mc == null)
            return response()->json(['status' => 404, "message" => "Compte rendu médical introuvable"]);
        $mc->plaintes = $r->input("plaintes");
        $mc->resume = $r->input("resume");
        $mc->traitement = $r->input("traitement");
        $mc->conclusion = $r->input("conclusion");
        $mc->save();
        return response()->json(["status" => 200, "message" => "Modifications enregistrées avec succès"]);   
    }
}