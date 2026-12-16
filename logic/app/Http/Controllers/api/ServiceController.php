<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Service;

class ServiceController extends Controller {
    public function add(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $v = Validator::make($r->all(), [
            'label' => 'required',
            'department_id' => "required",
        ]) ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => 'Formulaire invalide']);
        $s = Service::create([
            'label' => $r->input('label'),
            'department_id' => $r->input('department_id'), 
        ]); 
        return response()->json(['status' => 200, 'service' => $s ]);
    } 
    public function get($id){ 
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'department' => Service::with('department')->where('id',$id)->first()]);
    }
    public function getAll() { 
        if(!Auth::check())  
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'departments' => Service::with('department')->get()]);
    } 
}
