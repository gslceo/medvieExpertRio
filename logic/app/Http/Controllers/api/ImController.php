<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\ImResult;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class ImController extends Controller {
    public function setImData(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        if(Auth::user()->role!=8  && Auth::user()->role != 901)
            return response()->json(['status' => "501", "message" => "Aucune autorisation"]);  
        $v = Validator::make($r->all(), [
            "command" => "required",  
            "customer_id" => "required", 
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);

        if(($im = ImResult::find($c->im_result_id)) == null) {
            //$path = $r->file("attached_file") ? $r->file('attached_file')->store('public/im/'.$c->company_id) : null;
            $im_path = ($r->has("image_file") && $r->input("image_file") != 'null') ? $r->file('image_file')->store('public/im_im/'.$c->company_id) : null; 
            $m = ImResult::create([  
                "user_id" => $r->input("user_id"), 
                "last_modified_user_id" => $r->input("user_id"), 
            ]);   
            if($im_path!=null && $r->input("command") == 0)
                $m->image_file = $im_path;
            if($r->input("command") == 1) {
                $m->result == $r->input("result");
                $m->conclusion = $r->input("conclusion");
            } 
            $m->save();
            $c->im_result_id = $m->id;  
            $c->save();  
        }else{
            $im->result = $r->input("result");
            $im->conclusion = $r->input("conclusion");
            $im->last_modified_user_id = $r->input("user_id");
            $im->image_file = ($r->has("image_file") && $r->input("image_file") != 'null') ? $r->file('image_file')->store('public/im_im/'.$c->company_id) : $im->image_file; 
            $im->save();
        }
            
        return response()->json(["status" => 200, 'message' => "Les informations ont été enregistrées"]);   
    } 
    public function makeSample(Request $r) { 
        if(!Auth::check() && Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        if(Auth::user()->role!=8  && Auth::user()->role != 10)
            return response()->json(['status' => "501", "message" => "Aucune autorisation"]);  
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "customer_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Erreur de validation ".$v->errors()]);
            if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
            if($c->im_result_id == null) {
                $i = ImResult::create([
                    "user_id" => $r->input("user_id"),
                    "status" => 1,
                ]); 
                $c->im_result_id = $i->id;   
            } 
        $c->save(); 
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]);  
    }
}
