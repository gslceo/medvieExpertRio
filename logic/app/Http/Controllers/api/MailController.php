<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use App\Rules\CheckMobile;
use App\Mail\SendUserSuggestion;

class MailController extends Controller {
    
    public function sendEmail(Request $request){ 
        sleep(3);
        $validator = Validator::make($request->all(), [
            "name" => ['required'],
            "email" => ['email'],
            "content" => ['required'], 
            "phone" => ['required']     
        ]);  
        if($validator->fails())
            return response()->json(['status'=>500, 'message'=>'Erreur donnees, veuillez reéssayer']);
        $details = ["uemail"=>$request->input('email'),
                    "uname" => $request->input('name'),
                    "uphone" => $request->input('phone'),
                    "content" => $request->input('content')];
        Mail::send(new SendUserSuggestion($details));
        return response()->json(['status'=>200, 'message'=>'Mail envoyé, Merci de votre contribution']);
    } 
}
