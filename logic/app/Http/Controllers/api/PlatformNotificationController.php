<?php

namespace App\Http\Controllers\api;

use App\Helpers\Osms;
use App\Http\Controllers\Controller;
use App\Models\PlatformNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PlatformNotificationController extends Controller {
    public function sendNotifications($type) {
        //return response()->json(['status' => 'no']); 
        $sent_count = 0;
        $notifications = PlatformNotification::where("type", $type)
            ->where('status', 0)
            ->limit(40)
            ->offset(0)
            ->get(); 
        foreach($notifications as $notification) {
            if($type == 'sms') {

            //NIMBA SMS API
                /*$req = Http::withHeaders([
                'Authorization' => 'Basic ZDcyNDhjYTJjYjQ3YTA5ZGU3ZjM3MTlhN2JjNTMwODQ6M3FWNllLN0tObmJicnBBVWdGM1JQMXFXWEVwYnNxXzdwMVJpS20yYWxtSFc4RHpSN2NtN3dCYjFXeDBac0NWQkxsM1JFZUhFdnVZZVVqUkl6SVVzOFJzZEx1dGpGbUJrc3F5Sm1BeG1ZN00=',
                "Content-Type" => "application/json", 
                    ])->post('https://api.nimbasms.com/v1/messages', [   
                            "to" => [$notification->mobile],       
                            "sender_name" => "MEDVITALE",          
                            "message" => $notification->content,    
                            "channel" => "sms", 
                        ]); 
                if($req->status() == 201) {
                    $sent_count += 1;
                    Log::info('SMS success', [  
                        'phone' => $notification->mobile, 
                        "Info" => $req->body()
                    ]);
                    $notification->sent_at = Carbon::now();
                    $notification->status = 1;
                    $notification->save();
                }else{
                    Log::error('SMS send error', [
                        'phone' => $notification->mobile, 
                        'error' => $req->body()
                    ]);
                    }*/
                //END OF NIMBA SMS API

                //START ORANGE API
                //SMS NOTIFICATION CODE
                    $smsapiconfig = array( 
                        'clientId' => config('app.clientId'), 
                        'clientSecret' =>  config('app.clientSecret'), 
                    ); 
                    $osms = new Osms($smsapiconfig); 
                    $osms->setVerifyPeerSSL(false);
                    $tokenResponse = $osms->getTokenFromConsumerKey();  
                    $message = $notification->content;      
                    $smsResponse = $osms->sendSMS('tel:+2246240000', "tel:+".$notification->mobile, $message, "MEDVITALE");           
                    if (!empty($smsResponse['error'])) { 
                            Log::error('SMS send error', [
                            'phone' => $notification->mobile, 
                            'error' => $smsResponse['error']
                        ]);
                    }else{
                        $sent_count += 1;
                        Log::info('SMS success', [  
                            'phone' => $notification->mobile, 
                            "Info" => "Message envoyé", 
                        ]);
                        $notification->sent_at = Carbon::now();
                        $notification->status = 1;
                        $notification->save();
                    }   
                //END ORANGE API
            } 
    }  
    return response()->json(['status' => 200 , 'message' => $sent_count.' notifications sent']);
}
}
