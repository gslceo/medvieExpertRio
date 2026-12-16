<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\AudioTest;
use App\Models\Customer;

class AudioTestController extends Controller {
    public function setAudioData(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "attached_file*" => "required",
            //"comment" => "required",  
            //"hcright" => "required",
            //"hcleft" => "required", 
            "customer_id" => "required", 
            "user_id" => "required",
        ]); 
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/aud/'.$c->company_id) : null; 
        $m = AudioTest::create([  
            "comment" => $r->input("comment"), 
            "attached_file" => $path, 
            "hcright" => $r->input("hcright"),
            "hcleft" => $r->input("hcleft"),  
            "user_id" => $r->input("user_id")
        ]); 
        $c->audio_test_id = $m->id;
        $c->save();  
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    }
}
