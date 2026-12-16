<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class DepartmentController extends Controller {
    public function add(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $v = Validator::make($r->all(), [
            'label' => 'required',
        ]) ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => 'Formulaire invalide']);
        $d = Department::create([
            'label' => $r->input('label'),
            'user_id' => $r->input('user_id'), 
        ]); 
        return response()->json(['status' => 200, 'department' => $d ]);
    }
    public function get($id){ 
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'department' => Department::with('user')->where('id',$id)->first()]);
    }
    public function getAll() { 
        if(!Auth::check())  
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'departments' => Department::with('user')->with('employees')->get()]);
    } 
    public function getServiceTree() {
        $depts = Department::with('services.medicalItems')->get();
        $rd = null;
        return response()->json(['status' => 200, "services" => $depts]);
    }
}
