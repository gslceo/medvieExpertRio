<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator; 
use Illuminate\Support\Facades\Auth;
use App\Models\MedicalItem;

class MedicalItemController extends Controller {
    public function add(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $v = Validator::make($r->all(), [
            'label' => 'required',
            'service_id' => "required",
            'base_price' => "required",
        ]) ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => 'Formulaire invalide']);
        $m = MedicalItem::create([
            'label' => $r->input('label'),
            'service_id' => $r->input('service_id'),
            'base_price' => $r->input('base_price'), 
        ]);  
        return response()->json(['status' => 200, 'service' => $m ]);
    } 
    public function get($id){ 
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'department' => MedicalItem::with('service')->where('id',$id)->first()]);
    }
    public function getAll() { 
        if(!Auth::check())  
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'departments' => MedicalItem::with('service')->get()]);
    } 
}
