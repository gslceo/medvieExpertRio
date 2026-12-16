<?php

namespace App\Http\Controllers\api;

use App\Helpers\PhoneHelper;
use App\Http\Controllers\Controller;
use App\Jobs\SendSmsJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\Company;
use App\Models\Customer;
use App\Models\InsuranceCompany;
use App\Models\PlatformNotification;
use Carbon\Carbon;
use Illuminate\Support\Facades\Http;

class CompanyController extends Controller { 
    public function add(Request $r){
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $v = Validator::make($r->all(), [
            'label' => 'required',  
            "email" => "required",
            "protocole" => "required",
            "short_name" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']); 
        $c = Company::create([ 
            'label' => $r->input('label'),
            "short_name" => $r->input("short_name"),
            "protocole" => $r->input("protocole"),
            "email" => $r->input("email"), 
            'telephone' => $r->input('telephone'), 
            "status" => 1,
            'address' => $r->input('address'), 
        ]);
        return response()->json(['status' => 200, 'company' => $c]); 
    } 
    public function edit(Request $r){
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $v = Validator::make($r->all(), [
            "id" => "required", 
            'label' => 'required',  
            "email" => "required",
            "short_name" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide '.$v->errors()]); 
        $c = Company::where("id", $r->input("id"))->update([ 
            'label' => $r->input('label'), 
            "short_name" => $r->input("short_name"),
            "email" => $r->input("email"),
            'telephone' => $r->input('telephone'), 
            "status" => 1,
            'address' => $r->input('address'), 
        ]);
        return response()->json(['status' => 200, 'company' => $c]); 
    } 
    public function get($id){
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200, 'company' => Company::find($id)]);
    }
    public function getAll() {
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        $cq = Company::where("status", 1)->orderBy("label", "ASC");
        if(Auth::user()->role == 7) 
            $cq->where("id", Auth::user()->company_id);

        return response()->json(['status' => 200, 'companyList' => $cq->get()]);
    }  
    public function getPlanningCompanies($user_id) {
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200,
            "companies" => Company::whereHas("customers", function($q) {
                $q->where("created_at", "<=", Carbon::now()->subDays(10)->toDateTimeString());
            })
            ->withCount([
                'customers' => function ($query) { 
                   $query->where("created_at", "<=", Carbon::now()->subDays(10)->toDateTimeString());
                 }
              ])
            ->orderBy("customers_count", "DESC")  
            ->get() ,
            "count" => Customer::where("created_at", "<", Carbon::now()->subDays(10)->toDateTimeString())->count()
        ]);
    }
    public function getCompanyVaList($user_id, $cid) { 
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => 'Utilisateur non identifié']);
        return response()->json(['status' => 200,
            "customers" => Customer::where("company_id", $cid)
                ->where("created_at", "<=", Carbon::now()->subDays(10)->toDateTimeString())
                ->get() , 
            "count" => Customer::where("company_id", $cid)
                        ->where("created_at", "<", Carbon::now()->subDays(10)->toDateTimeString())->count()
        ]); 
    }
    public function sendSms(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "company_id" => "required",
            "message" => "required",
            "send_to" => "required", 
            "include_link" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Formulaire invalide "]);
        if(($c = Company::find($r->input("company_id"))) == null)
            return response()->json(['status' => 404, 'message' => 'Société introuvable']);
        $cq = Customer::where("company_id", $c->id); 
        $cc = Customer::whereIn('candidate_code', ['MV/TEST/4'])->get(); 
        switch($r->input("send_to")) { 
            case 0 :
                break; 
            case 1 : 
                $cq->where("status", 1); 
                $cc->where("status", 1); 
                break;
        }
        $message = $r->input("message"); 
        SendSmsJob::dispatch($message, $cc, $r->input("include_link"))->onQueue('sms');     
        SendSmsJob::dispatch($message, $cq->get(), $r->input("include_link"))->onQueue('sms');      
                
        /*$cq->chunk(200, function($candidates) use ($ph, $r, $message) {   
            foreach($candidates as $customer) { 
                $mobile = $ph->getWellFormated($customer->mobile_first, "224");
                if($r->input("include_link") == 1) 
                    SendSmsJob::dispatch($mobile, $message. " https://patient.medvitale.app/#/scanpatientcode/".urlencode($customer->candidate_code))->onQueue('sms');
                    else 
                        SendSmsJob::dispatch($mobile, $message)->onQueue('sms'); 
                $customer->last_send_date = Carbon::now();
                $customer->save(); 
            } 
        });    */
        $c->last_broadcast_date = Carbon::now();   
        $c->save();   
        return response()->json(['status' => 200, 'message' => "Opération lancée avec succès"]);
    }
    public function getReceiptCount($company_id, $send_to, $user_id) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        if(($c = Company::find($company_id)) == null)
            return response()->json(['status' => 404, 'message' => 'Société introuvable']);
        $cq = Customer::where("company_id", $c->id);
         switch($send_to) {
            case 0 :
                break; 
            case 1 :
                $cq->where("status", 1);
                break;
        }
        return response()->json(['status' => 200, 'count' => $cq->count()]);
    }
}
