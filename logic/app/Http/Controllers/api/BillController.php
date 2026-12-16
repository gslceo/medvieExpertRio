<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Bill;
use App\Models\BillCustomer;
use App\Models\Company;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class BillController extends Controller {
    public function create(Request $r) {
        sleep(4);
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "company_id" => "required",
            "candidates" => "required",
            "total_amount" => "required",
        ]);
        if($v->fails())
             return response()->json(['status' => 300, 'message' => "Erreur de validation des données"]);
        if(($comp = Company::find($r->input("company_id"))) == null )
            return response()->json(['status' => 404, 'message' => "Société introuvable"]);

        $cs = explode(",", $r->input("candidates"));
        $b  = Bill::create([
            "company_id" => $comp->id,
            "total_amount" => $r->input("total_amount"),
            "user_id" => Auth::user()->id,
            "paid_amount" => 0,
            "status" => 0,
        ]);
        if($b == null)
            return response()->json(['status' => 601, 'message' => "Impossible de créer la facture"]);
        foreach($cs as $cid) {
            if(($customer = Customer::find($cid)) == null)
                continue;
            BillCustomer::create([
                "bill_id" => $b->id,
                "customer_id" => $customer->id,
                "category" => $customer->category,
                "reason" => $customer->reason,
            ]);
        }
        return response()->json(['status' => 200, 'message' => "Facture créée avec succès"]);
    }
    public function getBills($lim, $offset, $user_id) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        return response()->json(['status' => 200, 'bills' => 
            Bill::orderBy("created_at", "DESC") 
                ->take($lim) 
                ->offset($offset)    
                ->with(["billCustomers","billCustomers.customer", "company"])  
                ->get() 
                ,
        ]); 
    }
}
