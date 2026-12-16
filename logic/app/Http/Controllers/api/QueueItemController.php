<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\QueueItem;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class QueueItemController extends Controller {
    public function getDailyQueue($did) {
        return response()->json([
            "status" => 200, 
            "queueItems" =>
            QueueItem::where("department_id", $did)
                ->where("created_at", ">", Carbon::now()->startOfDay())
                ->where("created_at", "<", Carbon::now()->endOfDay())
                ->with("department") 
                ->with("customer")
                ->with('queueItemElements')
                ->with('queueItemElements.medicalItem.service')
                ->with("user")  
                ->get()
        ]);
    } 
} 
