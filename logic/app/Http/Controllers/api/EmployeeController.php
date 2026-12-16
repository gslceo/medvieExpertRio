<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth; 
use Illuminate\Support\Facades\Validator;

class EmployeeController extends Controller {
    public function create(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 200, 'message' => 'Aucune session valide']);
        $v = Validator::make($r->all(), [
            "firstname" => "required",
            "lastname" => "required",
            "mobile" => "required",
            "job" => "required", 
            "matricule" => "required",
            "department_id" => "required",
            "user_id" => "required", 
            "photo*" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Erreur de validation des données. Code: ".$v->errors()]);

        $path = $r->file() ? $r->file('photo')->store('public/employees/photo') : null;   

        $e = Employee::create([
            "firstname" => $r->input("firstname"),
            "lastname" => $r->input("lastname"),
            "matricule" => $r->input("matricule"), 
            "job" => $r->input("job"), 
            "photo" => $path,
            "mobile" => $r->input("mobile"),  
            "department_id" => $r->input("department_id"),
            "user_id" => $r->input("user_id"), 
        ]);
        return response()->json(['status' => 200, 'message' => 'Opération réussie']); 
    }
    public function edit(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 200, 'message' => 'Aucune session valide']);
        $v = Validator::make($r->all(), [
            "id" => "required",
            "firstname" => "required",
            "lastname" => "required",
            "mobile" => "required",
            "job" => "required", 
            "department_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Erreur de validation des données. Code: ".$v->errors()]);
        if(($e = Employee::find($r->input("id"))) == null)
            return response()->json(['status' => 200, "message" => 'Employé(e) introuvable']) ;
        Employee::where("id", $e->id)
            ->update([
                "firstname" => $r->input("firstname"),
                "lastname" => $r->input("lastname"), 
                "job" => $r->input("job"), 
                "mobile" => $r->input("mobile"), 
                "department_id" => $r->input("department_id"),
        ]);
        return response()->json(['status' => 200, 'message' => 'Opération réussie']); 
    }
    public function getAll($user_id) {
        if(!Auth::check() || Auth::user()->id != $user_id) 
            return response()->json(['status' => 500, 'message' => 'Aucune session valide']);
        if(($u = User::find($user_id)) == null)
            return response()->json(['status' => 300, 'message' => 'Opération interdite']);
        if($u->role != 10 && $u->role != 901) 
            return response()->json(['status' => 501, 'message' => 'Aucune permission']);
        return response()->json(['status' => 200, 'employees' => Employee::with("department")->get()]);
    }
}
