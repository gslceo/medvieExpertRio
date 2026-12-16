<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Customer;
use App\Models\VisioTest;
use App\Models\VisoTest;

class VisioTestController extends Controller {
    public function setVisioData(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "attached_file*" => "required",
            'binocular' => 'required',       
            'leftsight' => 'required',  
            'rightsight' => 'required',   

            'f_binocular' => 'required',       
            'f_leftsight' => 'required',  
            'f_rightsight' => 'required',   
            //'colorseeing' => 'required', 
            //"customer_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide s".$v->errors()]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/visio/'.$c->company_id.'/') : null;
        $m = VisioTest::updateOrCreate(["id" => $r->input("id")],[ 
            'binocular' => $r->input('binocular'),
            'leftsight' => $r->input('leftsight'),   
            'rightsight' => $r->input('rightsight'),   

            'f_binocular' => $r->input('f_binocular'),  
            'f_leftsight' => $r->input('f_leftsight'),
            'f_rightsight' => $r->input('f_rightsight'),    

            'colorseeing' => ($r->input('colorseeing') == 'undefined' || $r->input("colorseeing") == null) ? null : $r->input("colorseeing"),
            'blowtest' => ($r->input('blowtest') == 'undefined' || $r->input("blowtest") == null) ? null : $r->input("blowtest"),
            'peripheral' => ($r->input('peripheral') == 'undefined' || $r->input("peripheral") == null) ? null : $r->input("peripheral"), 
            "comment" => $r->input("comment"), 
            "attached_file" => $path, 
            "user_id" => $r->input("user_id")
        ]); 
        $c->visio_test_id = $m->id;
        $c->save();   
        return response()->json(["status" => 200, 'message' => "Le visio test à été enregistré"]); 
    }
}
