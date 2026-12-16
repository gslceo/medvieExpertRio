<?php

namespace App\Http\Controllers\api;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use App\Models\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AdminController extends Controller {
    public function suLogin(Request $request){
        sleep(3); 
        $validator = Validator::make($request->all(),[
            "sulogin" => "required",
            "supassword" => "required"  
        ]); 
        if(!$validator->fails()){
            if(Auth::guard('admin')->attempt(['login'=>$request->input('sulogin'),'password'=>$request->input('supassword')])){
                $admin = Admin::where('login', $request->input('sulogin'))->first();
                return response()->json(['status' => 200, 'admin' => $admin]);
            }else{
                return response()->json(['status' => 500, 'message' => "Nom d'utilisateur ou mot de passe incorrecte"]);
            }   
        }else{
            return response()->json(['status' => 501, 'message' => "Nom d'utilisateur ou mot de passe incorrecte"]);            
        }
        
    }
    public function suLogout(Request $request){
       //Session::flush();
        Auth::guard('admin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return response()->json(['status'=>'200']); 
    } 
}
