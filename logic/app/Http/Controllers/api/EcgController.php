<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\Customer;
use App\Models\Ecg;

class EcgController extends Controller {
    public function setEcg(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "customer_id" => "required", 
            "command" => "required",
            "user_id" => "required", 
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null) 
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);

        $ecg = Ecg::find($c->ecg_id);

        $path = $r->file() ? $r->file('file')->store('public/ecg/'.$c->company_id) : null; 

        if($ecg == null) {
            $e = Ecg::create([ 
                "user_id" => $r->input("user_id"),
            ]); 
            if($path!=null && $r->input("command") == 0) {
                $e->file = $path;
            }
            if($r->input("command") == 1) {
                $e->comment = $r->input("comment");
            }
            $e->save();  
            $c->ecg_id = $e->id;  
            $c->save(); 
        }else{
            $ecg->comment = $r->input("comment");
            $ecg->user_id = $r->input("user_id");
            if($path!=null) 
                $ecg->file = $path;
            $ecg->save();         
        }  
        $c->save(); 
        return response()->json(["status" => 200, 'message' => "Données enregistré !"]);  
    }
}
