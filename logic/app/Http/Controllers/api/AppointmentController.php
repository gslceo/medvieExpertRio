<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Company;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AppointmentController extends Controller {
    public function __construct() {
        if(!Auth::check()){
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        }
    }
    public function setAppointment(Request $r){
        if(Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "company_id" => "required",
            "reason" => "required",
            "date" => "required",
            "priority" => "required",
            "user_id" => "required", 
        ]);
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']);
        if(($c = Company::find($r->input("company_id"))) == null)
            return response()->json(['status' => 404, 'message' => "Société introuvble"]);
        $a = Appointment::create([
                "company_id" => $r->input("company_id"),
                "reason" => $r->input("reason"),
                "candidates_count" => $r->input("candidates_count"),
                "date" => Carbon::createFromTimestamp(strtotime($r->input("date"))),   
                "priority" => $r->input("priority"), 
                "comment" => $r->input("comment"),
                "user_id" => $r->input("user_id"), 
            ]);     
        return response()->json(['status' => 200, "appointment" => $a]);
    }
    public function editAppointment(Request $r){
        if(Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "id" => "required",
            "company_id" => "required",
            "reason" => "required",
            "date" => "required",
            "priority" => "required",
            "user_id" => "required", 
        ]);
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']);
        if(($c = Company::find($r->input("company_id"))) == null)
            return response()->json(['status' => 404, 'message' => "Société introuvable"]);
        Appointment::where("id",$r->input("id"))->update([
                "company_id" => $r->input("company_id"),
                "reason" => $r->input("reason"),
                "candidates_count" => $r->input("candidates_count"),
                "date" => Carbon::createFromTimestamp(strtotime($r->input("date"))),   
                "priority" => $r->input("priority"),
                "comment" => $r->input("comment"),
                "user_id" => $r->input("user_id"), 
            ]); 
        return response()->json(['status' => 200, "message" => "Opération réussie"]);
    }
    public function getAll($uid) {
        if(!Auth::check() || Auth::user()->id!=$uid)
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        return response()->json(['status' => 200, 
        "map" => Appointment::where("date", ">", Carbon::now()->startOfMonth())
                ->where("date", "<=", Carbon::now()->endOfMonth())  
                ->with("company")   
                ->with("user")
                ->get(),
        "uap" => Appointment::where("date", ">", Carbon::now())
            ->where("date", "<=", Carbon::now()->endOfMonth())
            ->with("company")  
            ->with("user")
            ->get(),    
        "mapd" => Appointment::where("date", ">", Carbon::now()->startOfMonth())
                ->where("date", "<=", Carbon::now()->endOfMonth())
                ->with("company")  
                ->with("user")
                ->pluck("date"),
        "uapd" => Appointment::where("date", ">", Carbon::now())
                ->where("date", "<=", Carbon::now()->endOfMonth())
                ->with("company")  
                ->with("user")
                ->pluck("date"),
        "totalMonth" => Appointment::where("date", ">", Carbon::now()->startOfMonth())
                ->where("date", "<=", Carbon::now()->endOfMonth())
                ->count(),
        "totalUpcoming" => Appointment::where("date", ">", Carbon::now())
                ->where("date", "<=", Carbon::now()->endOfMonth())
                ->count(),
        ]);
    } 
    public function delete(Request $r) {
        if(Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        $v = Validator::make($r->all(), [
            "id" => "required",
            "user_id" => "required", 
        ]);
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']);
        if(($a = Appointment::find($r->input("id"))) == null)
            return response()->json(['status' => 404, 'message' => "Rdv introuvable"]);
        $a->delete();
        return response()->json(['status' => 200, "message" => "Opération réussie"]);
    }
}
