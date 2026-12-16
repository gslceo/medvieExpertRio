<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Carbon;
use App\Models\Compte;
use App\Models\Conclusion;
use App\Models\Consultation;
use App\Models\Customer;
use App\Models\Patient;
use App\Models\Record;
use Illuminate\Support\Facades\Auth;

class ReportsController extends Controller { 
    public function getKeyStats($from, $to,$user_id){ 
        sleep(2); 
        if(!Auth::check() || (Auth::user()->role !=101 && Auth::user()->role !=901)) 
            return response()->json(['status' => 500, "message" => "Aucune autorisation"]);
        return response()->json([
            "status" => 200, 
            "mdata" => [ 
                "candidatCount" => Customer::where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(), 
                "certCount" => Conclusion::where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "laboCount" => Customer::where("laboratory_result_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "mcheckCount" => Customer::where("medecine_questions_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "imCount" => Customer::where("im_result_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "audioQuestion" => Customer::where("audio_test_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "visioCount" => Customer::where("visio_test_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "spiroCount" => Customer::where("spirometrie_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(), 
                "vaccinCount" => Customer::where("vaccin_process_id", "<>", null)->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "mrCount" => Conclusion::where("mr_general_state", )->where("created_at", ">", Carbon::now()->startOfMonth())->where("created_at","<=",Carbon::now()->endOfMonth())->count(),
                "lateFilesCount" => Customer::whereDate('created_at', '<=', now()->subDays(6)->setTime(0, 0, 0)->toDateTimeString())->whereHas("conclusion" , function($q) {
                    $q->where("file", null);  
                })->count(),
                "day_sent_count" => Conclusion::where('last_send_at', '>', Carbon::now()->startOfDay())->where('last_send_at', '<=', Carbon::now()->endOfDay())->count(),
                "week_sent_count" => Conclusion::where('last_send_at', '>', Carbon::now()->startOfWeek())->where('last_send_at', '<=', Carbon::now()->endOfWeek())->count(),
                "month_sent_count" => Conclusion::where('last_send_at', '>', Carbon::now()->startOfMonth())->where('last_send_at', '<=', Carbon::now()->endOfMonth())->count(),
            ],
         "lfiles" => Customer::whereDate('created_at', '<=', Carbon::now()->subDays(6)->setTime(0, 0, 0)->toDateTimeString())->where("status", 0)->whereDate("created_at", '>', now()->subDays(30))
                        ->with('company')    
                        ->get()        
        ]); 
    }
    public function getLateRecords($user_id){ 
        if(!Auth::check() || (Auth::user()->role !=101 && Auth::user()->role !=901)) 
            return response()->json(['status' => 500, "message" => "Aucune autorisation"]);
        return response()->json([ 
            "status" => 200, 
            "records" => Customer::where("status", 0)->whereDate('created_at', '<=', now()->subDays(3)->setTime(0, 0, 0)->toDateTimeString())->whereDate("created_at", '>', now()->subDays(30))
                ->with('company')
                ->get()        
        ]); 
    }
}
