<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Customer;
use App\Models\Spirometrie;

class SpirometrieController extends Controller {
    public function setResult(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "status" => "required", 
            "customer_id" => "required", 
            "user_id" => "required",
        ]); 
        if($v->fails()) 
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/spiro/'.$c->company_id) : null; 
        $m = Spirometrie::create([   
            "comment" => $r->input("comment"), 
            "file" => $path, 
            "status" => $r->input("status"),
            "user_id" => $r->input("user_id"),  
        ]); 
        $c->spirometrie_id = $m->id; 
        $c->save();   
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    }
    public function editResult(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "id" => "required",
            "status" => "required", 
            "customer_id" => "required", 
            "user_id" => "required",
        ]); 
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/spiro/'.$c->company_id) : null; 
        $m = Spirometrie::where("id", $r->input("id"))
            ->update([  
            "comment" => $r->input("comment"), 
            "file" => $path, 
            "status" => $r->input("status"),
            "user_id" => $r->input("user_id"),  
        ]); 
        $c->save();   
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    }
}
