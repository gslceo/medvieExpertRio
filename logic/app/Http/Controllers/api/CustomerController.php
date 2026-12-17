<?php

namespace App\Http\Controllers\api;

use App\Helpers\PhoneHelper;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\User;
use Illuminate\Support\Facades\Storage;
use App\Models\Customer;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use App\Helpers\Osms;
use App\Models\Company;
use App\Models\Conclusion;
use App\Models\ConclusionArchive;
use App\Models\CustomerArchive;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;

class CustomerController extends Controller {

    public function __construct()
    {
        //$this->middleware('auth');
    }
    public function create(Request $r, $uid) {
        $rq = User::where('id', $uid);
        $user = $rq->first();
        if (!$rq->exists() || Auth::user()->id != $user->id)
            return response()->json(['status' => 400, 'message' => "Vous n'avez pas le droit d'effectuer cette opération"]);
        $validator = Validator::make($r->all(), [ 
            "name" => "required",
            'birthdate' => "required",
            'nationality' => "required",
            "matricule" => "required",
            'company_id' => "required", 
            'job' => "required", 
	        "category" => "required",
            'reason' => "required",
            'address' => "required",
            'mobile_first' => "required",
            'idnumber' => "required",
            'idnumber_expire_date' => "required",
            "signature" => "required",
            'sos_person_name' => "required",
            'sos_person_mobile' => "required",
            "user_id" => "required",
        ]); 
        if ($validator->fails())
            return response()->json(['status' => 300, 'message' => 'Erreur de validation des donnees ' . $validator->errors()]);
        //CHECK IF EXISTS
        if(Customer::where('mobile_first', $r->input('mobile_first'))->exists())   
          return response()->json(['status'=>303, 'message'=>'Ce patient existe déjà !']);
        if (($c = Company::find($r->input("company_id"))) == null)
            return response()->json(['status' => 404, "Socitété introuvable"]);

        $path = "";
        //if($r->has("signature" && $r->input("signature") != "null" && $r->input("signature") != 'undefined' && $r->input("signature") != null)) {
            global $path;
            $image_parts = explode(";base64,", $r->input('signature')); 
            $image_type_aux = explode("image/", $image_parts[0]);
            $image_type = $image_type_aux[1];   

            $image_base64 = base64_decode($image_parts[1]); 
            $fileName = uniqid() . '.png';
    
            $path = "public/sign_consent/".$fileName;    
            $fileStored = Storage::put($path, $image_base64);       
            if($fileStored!=1)                 
                return response()->json(['status' => 500, 'message' => 'Impossible de charger la signature']); 
            
            $id_file_path = $r->file() ? $r->file('file')->store('public/customer_id') : null; 

            if(($r->input("id_file") == 'undefined' || $r->input("id_file") == 'null') && $c->protocole == "rio")
                 return response()->json(['status' => 330, 'message' => 'Impossible de charger la pièce']); 
            if($id_file_path==null && $c->protocole == "rio")  
                return response()->json(['status' => 331, 'message' => 'Impossible de charger la pièce']); 

        //}      
        $ph = new PhoneHelper();
        $mobile = $ph->getWellFormated($r->input('mobile'), '224');
        $np = Customer::create([
            'name' => $r->input("name"), 
            'matricule' => $r->input("matricule"),
            "id_file" => $id_file_path, 
            'birthdate' => Carbon::createFromTimestamp(strtotime($r->input("birthdate"))),
            'nationality' => $r->input("nationality"),
            'company_id' => $r->input("company_id"),
            "sapId" => $r->input("sapId"), 
            'job' => $r->input("job"),
            'reason' => $r->input("reason"), 
            'address' => $r->input("address"),
	        'category' => $r->input("category"),
            'mobile_first' => $r->input("mobile_first"), 
            'mobile_second' => $r->input("mobile_second"),
            "sign_consent" => $path, 
            'idnumber' => $r->input("idnumber"),
            'idnumber_expire_date' => $r->input("idnumber_expire_date") == 'undefined' ? null : Carbon::createFromTimestamp(strtotime($r->input("idnumber_expire_date"))),
            'email' => $r->input("email"),
            'sos_person_name' => $r->input("sos_person_name"),
            'sos_person_mobile' => $r->input("sos_person_mobile"),
            'sos_person_email' => $r->input("sos_person_email"),
            "user_id" => $r->input("user_id"),
        ]);
        $n_ext = Customer::where("company_id", $c->id)->count() + 1;  
        $ccode = "MV/" . $c->short_name . "/" . $n_ext ;
        while(Customer::where("candidate_code", $ccode)->exists()) {
            global $ccode;
            global $n_ext ;      
            $n_ext += 1; 
            $ccode = "MV/" . $c->short_name . "/" . $n_ext ;   
        }  
        if($r->input("link") != 'undefined' && $r->input("link") != null)
            $np->link = $r->input("link");  
        $np->candidate_code = "MV/" . $c->short_name . "/" . $n_ext; 
        if($r->has("sub_category"))
            $np->sub_category = $r->input("sub_category"); 
        $np->save();   
        if($np!=null) {
            $smsapiconfig = array(
                'clientId' => config('app.clientId'),
                'clientSecret' =>  config('app.clientSecret'),
            );
            //$osms = new Osms($smsapiconfig); 
            //$osms->setVerifyPeerSSL(false);
            //$tokenResponse = $osms->getTokenFromConsumerKey(); 
            $ph = new PhoneHelper(); 
            $mobile = $ph->getWellFormated($np->mobile_first, "224"); 
            //if (empty($tokenResponse['access_token'])) 
              //  return response()->json(['status' => 601, 'message' => "Erreur de messagerie, veuillez verifier le numéro mobile"]);
            //$message = "Bienvenue chez Medvie, vous avez le dossier " . $np->candidate_code . ". gardez le soigneusement et rendez-vous dans nos laboratoires pour les prélèvements. Merci.";
            //$smsResponse = $osms->sendSMS('tel:+2246240000', "tel:+".$mobile, $message, "MEDVITALE");
            //if (!empty($smsResponse['error']))   
                //return response()->json(['status' => 200, 'message' => 'Opération réussie ! ID DOSSIER : ' . $np->candidate_code.". Une erreur de messagerie est survenue, ".$smsResponse["error"]]);
        }   
        return response()->json(['status' => 200, 'customer' => $np, 'message' => 'Opération réussie ! ID DOSSIER : ' . $np->candidate_code]);
    }
    public function update(Request $r) 
    {
        $rq = User::where('id', $r->input("user_id"));
        $user = $rq->first();
        if (!$rq->exists() || Auth::user()->id != $user->id)
            return response()->json(['status' => 400, 'message' => "Vous n'avez pas le droit d'effectuer cette opération"]);
        $validator = Validator::make($r->all(), [
            "id" => "required",
            "name" => "required",
            'birthdate' => "required",
            'nationality' => "required",
            'company_id' => "required",
            "matricule" => "required",
            'job' => "required",
	        "category" => "required",
            "candidate_code" => "required",
            'reason' => "required",
            'address' => "required",
            'mobile_first' => "required",
            'idnumber' => "required",
            'idnumber_expire_date' => "required",

            'sos_person_name' => "required",
            'sos_person_mobile' => "required",
            "user_id" => "required",
        ]);
        if ($validator->fails())
            return response()->json(['status' => 300, 'message' => 'Erreur de validation des donnees ' . $validator->errors()]);
        //if(Customer::where('mobile', $r->input('mobile'))->exists())   
        //  return response()->json(['status'=>303, 'message'=>'Ce patient existe déjà !']);

        $ph = new PhoneHelper();
        $mobile = $ph->getWellFormated($r->input('mobile'), '224');

        if (($np = Customer::find($r->input("id"))) == null)
            return response()->json(['status' => 404, 'message' => "Candidate introuvable"]);

        Customer::where("id", $r->input("id"))->update([
            'name' => $r->input("name"),
            'matricule' => $r->input("matricule"),
            'birthdate' => Carbon::createFromTimestamp(strtotime($r->input("birthdate"))),
            'nationality' => $r->input("nationality"),
            'company_id' => $r->input("company_id"),
            'job' => $r->input("job"),
            'reason' => $r->input("reason"),
            'address' => $r->input("address"),
	        'category' => $r->input("category"),
            "link" => ($r->input("link") == 'undefined' || $r->input("link") == null) ? null : $r->input("link"),
            'mobile_first' => $r->input("mobile_first"), 
            'mobile_second' => $r->input("mobile_second"), 
            'idnumber' => $r->input("idnumber"),
            'idnumber_expire_date' => Carbon::createFromTimestamp(strtotime($r->input("idnumber_expire_date"))),
            'email' => $r->input("email"),
            'sos_person_name' => $r->input("sos_person_name"),
            'sos_person_mobile' => $r->input("sos_person_mobile"),
            'sos_person_email' => $r->input("sos_person_email"), 
            "user_id" => $r->input("user_id"),
        ]);
        return response()->json(['status' => 200, 'customer' => $np, 'message' => 'Opération réussie ! ID DOSSIER : ' . $np->candidate_code]);
    }
    public function getCustomer($id, $userId)
    {
        $user = User::find($userId);
        if (empty($user)) {
            return response()->json(['status' => 300, 'message' => 'Utilisateur invalide']);
        } 
        $p = Customer::find($id);
        if (!empty($p)) {
            return response()->json(['status' => 200, 'patient' => $p]);
        }
        return response()->json(['status' => 300, 'message' => "Impossible d'obtenir les données"]);
    }
    public function getFromCode(Request $r) {
        if(!Auth::check())
            return response()->json(['status' =>500, 'message' => "Aucune session valide"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "candidate_code" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Donnée(s) invalides"]);
        if(($c = Customer::where("candidate_code", $r->input("candidate_code"))->with("company")->first()) == null)
            return response()->json(['status' => 404, 'message' => 'Candidat introuvable']);
        return response()->json(['status' => 200, 'customer' => $c]); 
    } 
    public function getCustomerResult($id) {
        $p = Customer::with("conclusion")->find($id);
        if (!empty($p)) {
            return response()->json(['status' => 200, 'customer' => $p]);
        }
        return response()->json(['status' => 300, 'message' => "Impossible d'obtenir les données"]);
    }
    public function getCustomerById($id, $userId)
    {
        $user = User::find($userId);
        if (empty($user)) {
            return response()->json(['status' => 300, 'message' => 'Utilisateur invalide']);
        }
        $p = Customer::where('idnumber', $id)->with("company.insurance_company")->first();
        if (($p != null)) {
            return response()->json(['status' => 200, 'patient' => $p]);
        }
        return response()->json(['status' => 300, 'message' => "Impossible d'obtenir les données"]);
    }
    public function getCurrentDayCustomers($uid)
    {
        $rq = User::where('id', $uid);
        $user = $rq->first();
        if (!$rq->exists()) {
            return response()->json(['status' => 300, 'message' => 'Utilisateur introuvable']);
        }
        $qr = Customer::where('created_at', '>', Carbon::now()->subMonths(2))
            ->where('created_at', '<', Carbon::now()->endOfDay())
            ->orderBy("created_at", "DESC")
            ->with('user')
            ->with('audioTest')
            ->with('visioTest')
            ->with("company")
            //->with('paymentmethod')   
            ->orderBy('id', 'desc');
        return response()->json(['customers' => $qr->get(), 'status' => 200]);
    }
    public function getCurrentDayQueue($uid)
    {
        $rq = User::where('id', $uid);
        $user = $rq->first();
        if ($rq->exists()) {
            $qr = Customer::where('created_at', '>', Carbon::now()->startOfYear())
                //$qr = Customer::where('created_at', '>', Carbon::now()->subDays(2))   
                ->where('created_at', '<', Carbon::now()->endOfYear())
                ->where('laboresult_id', null)
                ->orderBy("created_at", "DESC")
                ->with('laboresult')
                ->with('audioTest')
                ->with('visioTest')
                ->with(['user'])
                ->whereHas('user', function ($q) use ($user) {
                    $q->where('zone_id', $user->zone_id);
                })
                ->orderBy('id', 'desc');
            return response()->json(['customers' => $qr->get(), 'status' => 200]);
        } else {
            return response()->json(['status' => 300, 'message' => 'Utilisateur introuvable']);
        }
    }

    public function getLaboQueue(Request $r) {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = ($r->input("company_id") == 0) ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
        //$q = Customer::where("company_id", $r->input("company_id"))
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company") 
                ->with("laboratoryResult")
                ->with("laboratoryResult.hemato")
                ->with("laboratoryResult.coproculture") 
                ->with("laboratoryResult.biochimie")
                ->with("laboratoryResult.serologie")
                ->with("laboratoryResult.ionogramme") 
                ->with("laboratoryResult.urine")
                ->with("laboratoryResult.drugTest")
                ->with("laboratoryResult.parasitologie")
                ->with("laboratoryResult.ecbu")
                ->with("laboratoryResult.hemostase")
                ->with("laboratoryResult.bloodParasitology") 
                ->with('audioTest')
                ->with('visioTest')
                ->with('vaccinProcess');
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");  
        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getMedicalQueue(Request $r) {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            //$q->whereNotNull("laboratory_result_id")
            $q->take($r->input("limit"))  
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with(["LaboratoryResult", "LaboratoryResult.hemato", "LaboratoryResult.urine", "audioTest", "visioTest", "vaccinProcess", "medecineQuestions", "company"]);
                //->whereHas("LaboratoryResult", function($q) {
                   //$q->whereNotNull("sample_code"); 
                //});
                //->whereHas("audioTest") 
                //->whereHas("visioTest")
                //->whereHas("spirometrie"); 

        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
               // ->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");  ;
        return response()->json(['status' => 200, "customers" => $q->get()]);
    } 
    public function getImQueue(Request $r) {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
            $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));  
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with(["company", 'audioTest', 'visioTest', 'vaccinProcess', 'imResult', 'medecineQuestions']);

        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");  

        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getEcgQueue(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
            ->offset($r->input("offset"))
            ->orderBy("created_at", "DESC")
            ->with("company")
            ->with('audioTest')
            ->with('visioTest') 
            ->with('vaccinProcess')
            ->with('imResult')
            ->with('ecg');

        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
            
        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getAudioQueue(Request $r) {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company")
                ->with('audioTest')
                ->with('visioTest')
                ->with('vaccinProcess');

        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%") ;
        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getVisioQueue(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company")
                ->with('audioTest')
                ->with('visioTest')
                ->with('vaccinProcess');

        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");

        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getVaccinQueue(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company")
                ->with('audioTest')
                ->with('visioTest')
                ->with('vaccinProcesses.customer')
                ->with('vaccinProcess');
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");

        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getSpiroQueue(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company") 
                ->with('spirometrie') ;
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%"); 

        return response()->json(['status' => 200, "customers" => $q->get()]);
    }
    public function getConclusionCustomers(Request $r) {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            $q->take($r->input("limit"))
                ->offset($r->input("offset")) 
                ->orderBy("created_at", "DESC")
                ->with(["company", "user", "conclusion", "audioTest", "visioTest", "medecineQuestions.user", "vaccinProcesses", "vaccinProcess", "spirometrie", "imResult", "laboratoryResult", "laboratoryResult.hemato", 'laboratoryResult.coproculture', "laboratoryResult.bloodParasitology", "laboratoryResult.biochimie", "laboratoryResult.serologie", "laboratoryResult.ionogramme", "laboratoryResult.urine", "laboratoryResult.drugTest", "laboratoryResult.parasitologie", "laboratoryResult.ecbu", "laboratoryResult.hemostase", "vaccinProcess", "ecg"]) ; 
                //->whereHas("medecineQuestions")  
                //->whereHas("laboratoryResult", function($q) {    
                     //$q->where("status", 1); 
                //});  
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");
        
        return response()->json(['status' => 200, "customers" => $q->get(), 
        
            "currentTotal" => $q->count(),
            "currentPending" => $q->where("status",0)->count(),
            "currentCerts" => $q->whereHas("conclusion", function($q) {
                $q->whereNotNull("file"); 
            })->count(),  
       
        ]);
    }
    public function getByCompany(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id")); 
        
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with(["company", "conclusion", "audioTest", "visioTest", "medecineQuestions", "vaccinProcess", "spirometrie", "imResult", "laboratoryResult", "laboratoryResult.hemato", "laboratoryResult.biochimie", "laboratoryResult.serologie", "laboratoryResult.ionogramme", "laboratoryResult.urine", "laboratoryResult.drugTest", "laboratoryResult.parasitologie", "laboratoryResult.ecbu", "laboratoryResult.hemostase", "vaccinProcess", "ecg", "user"]) ;
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");
        
        return response()->json(['status' => 200, "customers" => $q->get(), 
        
            "currentTotal" => $q->count(),
            "currentPending" => $q->where("status",0)->count(),
            "currentCerts" => $q->whereHas("conclusion", function($q) {
                $q->whereNotNull("file"); 
            })->count(),  
       
        ]);
    }
    public function getPartnersCandidates(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id")); 
        
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with(["company", "conclusion", "audioTest", "visioTest", "medecineQuestions", "vaccinProcess", "spirometrie", "imResult", "laboratoryResult", "laboratoryResult.hemato", "laboratoryResult.biochimie", "laboratoryResult.serologie", "laboratoryResult.ionogramme", "laboratoryResult.urine", "laboratoryResult.drugTest", "laboratoryResult.parasitologie", "laboratoryResult.ecbu", "laboratoryResult.hemostase", "vaccinProcess", "ecg", "user"]) ;
        if ($r->input("mobile") != "" and $r->input("mobile") != null and $r->input("mobile") != "0")
            $q->where("mobile_first", "LIKE", "%" . $r->input("mobile") . "%");  
        $q->whereIn("status", [1,2]);

         
        return response()->json(['status' => 200, "customers" => $q->get(), 
        
            "currentTotal" => $q->count(),
            "currentPending" => $q->where("status",0)->count(),
            "currentCerts" => $q->whereHas("conclusion", function($q) {
                $q->whereNotNull("file"); 
            })->count(),  
        ]);
    }
    public function getRecordHistory($candidate_id, $user_id) { 
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        if (Auth::user()->id != $user_id)
            return response()->json(['status' => 501, "message" => "Aucune session active"]);
        if(($candidate = Customer::find($candidate_id)) == null)
            return response()->json(['status' => 404, 'message' => 'Dossier introuvable']);
        $archives = CustomerArchive::where("customer_id", $candidate_id)
                                    ->orderBy("created_at", "DESC")
                                    ->with(["company", "conclusion", "audioTest", "visioTest", "medecineQuestions", "vaccinProcess", "spirometrie", "imResult", "laboratoryResult", "laboratoryResult.hemato", "laboratoryResult.biochimie", "laboratoryResult.serologie", "laboratoryResult.ionogramme", "laboratoryResult.urine", "laboratoryResult.drugTest", "laboratoryResult.parasitologie", "laboratoryResult.ecbu", "laboratoryResult.hemostase", "vaccinProcess", "ecg", "user"])
                                    ->get();
        return response()->json(['status' => 200, "archives" => $archives,]);
    }
    public function getPeriodicByCompany(Request $r) { 
        if (!Auth::check()) 
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = ($r->input("company_id") == 0 || $r->input("company_id") == "0") ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
        if($r->has('protocole') && $r->input("protocole") != "0" && $r->input("protocole") != "undefined") {
            $q->whereHas("company", function($q) use ($r) {
                $q->where("protocole", $r->input("protocole"));  
            });   
        }
            $q->where("created_at", ">", Carbon::createFromTimestamp(strtotime($r->input("from"))))
                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                ->orderBy("created_at", "DESC")
                ->with(["company", "conclusion", "user"]); 
        if ($r->input("candidate_code") != "" and $r->input("candidate_code") != null and $r->input("candidate_code") != "0" and $r->input("candidate_code") != "undefined") 
            $q->where("candidate_code", "LIKE", "%" . $r->input("candidate_code") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%"); 
            return response()->json(['status' => 200, "customers" => $q->get(),              
        ]);
    }
    public function getFromFilters(Request $r) {
        if (!Auth::check()) 
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = ($r->input("company_id") == 0 || $r->input("company_id") == "0") ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
        if($r->has('protocole') && $r->input("protocole") != "0" && $r->input("protocole") != "undefined") {
            $q->whereHas("company", function($q) use ($r) {
                $q->where("protocole", $r->input("protocole")); 
            });
        }
            $q->where("created_at", ">", Carbon::createFromTimestamp(strtotime($r->input("from"))))
                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                ->orderBy("created_at", "DESC")
                ->with(["company", "conclusion",]); 
        if ($r->input("candidate_code") != "" and $r->input("candidate_code") != null and $r->input("candidate_code") != "0" and $r->input("candidate_code") != "undefined") 
            $q->where("candidate_code", "LIKE", "%" . $r->input("candidate_code") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%"); 
        
        return response()->json(['status' => 200, "customers" => $q->with("user")->get(),             
        ]);
    } 
    public function getCertsByCompany(Request $r) 
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
        
        //$q = Customer::where("company_id", $r->input("company_id"))
            $q->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company")
                ->with('conclusion')
                ->with('audioTest')
                ->with('visioTest')
                ->with('medecineQuestions')
                ->with('vaccinProcess') 
                ->with('spirometrie')  
                ->with('imResult')
                ->with('laboratoryResult') 
                ->with("laboratoryResult.hemato")
                ->with("laboratoryResult.biochimie")
                ->with("laboratoryResult.serologie")
                ->with("laboratoryResult.ionogramme")
                ->with("laboratoryResult.urine")
                ->with("laboratoryResult.drugTest")
                ->with("laboratoryResult.parasitologie")
                ->with("laboratoryResult.ecbu")
                ->with("laboratoryResult.hemostase") 
                ->with('vaccinProcess') 
                ->with("ecg");
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
                //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");
        
        return response()->json(['status' => 200, "customers" => $q->get(), 
        
            "currentTotal" => $q->count(),
            "currentPending" => $q->where("status",0)->count(),
            "currentCerts" => $q->whereHas("conclusion", function($q) {
                $q->whereNotNull("file");  
            })->count(),  
       
        ]);
    }
    public function getValidatedByCompany(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        
        $q = $r->input("company_id") == 0 ? Customer::query() : Customer::where("company_id", $r->input("company_id"));
            //$q = Customer::where("company_id", $r->input("company_id"))
            $q->where("status", 1)
                ->take($r->input("limit"))
                ->offset($r->input("offset"))
                ->orderBy("created_at", "DESC")
                ->with("company")
                ->with('conclusion')
                ->with('audioTest')
                ->with('visioTest')
                ->with('medecineQuestions')
                ->with('vaccinProcess') 
                ->with('spirometrie')  
                ->with('imResult')
                ->with('laboratoryResult') 
                ->with("laboratoryResult.hemato")
                ->with("laboratoryResult.biochimie")
                ->with("laboratoryResult.serologie")
                ->with("laboratoryResult.ionogramme")
                ->with("laboratoryResult.urine")
                ->with("laboratoryResult.drugTest")
                ->with("laboratoryResult.parasitologie")
                ->with("laboratoryResult.ecbu")
                ->with("laboratoryResult.hemostase") 
                ->with('vaccinProcess') 
                ->with("ecg");
        if ($r->input("keyword") != "" and $r->input("keyword") != null and $r->input("keyword") != "0")
            $q->where("candidate_code", "LIKE", "%" . $r->input("keyword") . "%");
            //->orWhere("mobile_first", "LIKE", "%" . $r->input("keyword") . "%");

        return response()->json(['status' => 200, "customers" => $q->get(), 
            "currentTotal" => $q->count(),
            "currentPending" => $q->where("status",0)->count(),
            "currentCerts" => $q->whereHas("conclusion", function($q) {
                $q->whereNotNull("file"); 
            })->count(),   
        ]);
    }
    public function getCustomersForBilling(Request $r) {
        if (!Auth::check()) 
            return response()->json(['status' => 500, "message" => "Aucune session active"]); 
        return response()->json(['status' => 200, 
            "customers" =>
                Customer::
                        where("created_at", ">", Carbon::createFromTimestamp(strtotime($r->input("from"))))
                        ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                        ->where("company_id",$r->input("company_id")) 
                        //->where("status", 1) 
                        ->orderBy("created_at", "DESC")  
                        ->with('company') 
                        ->with('conclusion')
                        ->get()
                    ]) ;
    }
    public function getCustomerSummary(Request $r) { 
        if (!Auth::check()) 
            return response()->json(['status' => 500, "message" => "Aucune session active"]); 
        $v = Validator::make($r->all(), [
            "from" => "required",
            "to" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => 'Données incomplètes']);

        return response()->json(['status' => 200, 
        "totalVisite" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))   
                                ->whereHas("company", function($q) {
                                    $q->where("protocole", "rio");      
                                })
                                ->count(), 
        "totalVa" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                                ->where("reason", 0)   
                                ->whereHas("company", function($q) {
                                    $q->where("protocole", "rio");
                                })
                                ->count(), 
        "totalPe" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                                ->where("reason", 1)   
                                ->whereHas("company", function($q) { 
                                    $q->where("protocole", "rio");
                                })
                                ->count(),   
        "totalFit" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                                ->whereHas("company", function($q) {
                                    $q->where("protocole", "rio");
                                })
                                ->whereHas("conclusion", function($q) {  
                                    //$q->whereNotNull("file")
                                        $q->whereIn("conclusion", array(1,2, 3, 7, 8, 9 , 10, 11));   
                                })->count() ,
        "totalFitRes" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                                ->whereHas("company", function($q) {
                                    $q->where("protocole", "rio");
                                })  
                                ->whereHas("conclusion", function($q) {  
                                    //$q->whereNotNull("file")
                                        $q->whereIn("conclusion", array(3, 10));   
                                })->count() ,
        "totalUnfit" => Customer::where("created_at", ">", Carbon::createFromTimestamp((strtotime($r->input("from")))))
                                ->where("created_at", "<=", Carbon::createFromTimestamp(strtotime($r->input("to"))))
                                ->whereHas("company", function($q) {
                                    $q->where("protocole", "rio");
                                })
                                ->whereHas("conclusion", function($q) { 
                                    //$q->whereNotNull("file")
                                    $q->whereIn("conclusion", array(4, 5, 6, 12, 13, 14)) ;   
                                })->count() ,  
        ]); 
    }  
    public function forward(Request $r) {  
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required", 
            "customer_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 400, "message" => "Données invalides"]);
        if(Auth::user()->role != 31 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => "Aucune autorisation"]);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, "message" => "Candidat introuvable"]); 
        if(($conclusion = Conclusion::where("customer_id",$r->input("customer_id"))->first()) == null)
            return response()->json(['status' => 404, "message" => "Aucune conclusion"]); 
        $c->status = 2; 
        $c->save();
        $conclusion->validated_at = Carbon::now(); 
        $c->validator_id = Auth::user()->id;  
        $conclusion->save(); 
        $c->save();
        return response()->json(['status' => 200, "message" => "Ok"]); 
    }
    public function terminate(Request $r) {  
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required", 
            "customer_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 400, "message" => "Données invalides"]);
        if(Auth::user()->role != 31 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => "Aucune autorisation"]);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, "message" => "Candidat introuvable"]); 
        if(($conclusion = Conclusion::where("customer_id",$r->input("customer_id"))->first()) == null)
            return response()->json(['status' => 404, "message" => "Aucune conclusion"]); 
        $c->status = 1; 
        $c->save();
        $conclusion->validated_at = Carbon::now();
        $c->validator_id = Auth::user()->id; 
        $conclusion->save(); 
        $c->save();
        return response()->json(['status' => 200, "message" => "Ok"]); 
    } 
    public function unterminate(Request $r) {  
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required", 
            "customer_id" => "required", 
        ]); 
        if($v->fails()) 
            return response()->json(['status' => 400, "message" => "Données invalides"]);
        if(Auth::user()->role != 31 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => "Aucune autorisation"]);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, "message" => "Candidat introuvable"]);
        $c->status = 0; 
        $c->save();  
        $conc = Conclusion::where("customer_id", $r->input("customer_id"))->first();
        if($conc != null) {
            if($conc->file != null) {
                $conc->file = null;
                File::delete($conc->file);
                $conc->save();
            }
        }
        return response()->json(['status' => 200, "message" => "Ok"]); 
    } 
    public function signConsent(Request $r) {
        if(!Auth::check() || Auth::user()->id != $r->input('user_id'))
            return response()->json(['status' => 601,  'message' => 'Accès interdit']);
        $valid = Validator::make($r->all(), [
               "signature" => "required",
               'user_id' => "required",  
               'customer_id'  => "required", 
        ]);
        if($valid->fails())
            return response()->json(['status' => 300,  'message' => 'Erreur de validation des données '.$valid->errors()]);
        
        if(($u = Customer::find($r->input('customer_id'))) == null)
            return response()->json(['status' => 404, 'message' => "Patient introuvable"]);

        $image_parts = explode(";base64,", $r->input('signature')); 
        $image_type_aux = explode("image/", $image_parts[0]);
        $image_type = $image_type_aux[1];   

        $image_base64 = base64_decode($image_parts[1]); 
        $fileName = uniqid() . '.png';

        $path = "public/sign_consent/".$u->id."/".$fileName;   
        $fileStored = Storage::put($path, $image_base64);     
        if($fileStored!=1)                 
                return response()->json(['status' => 500, 'message' => 'Impossible de charger la signature']); 
        $u->signaturenv = $path;
        $u->save();
        return response()->json(['status' => 200,  'message' => 'Questionnaire signé et enregistré']);         
    }
    public function initCardAccess(Request $r) { 
        $v = Validator::make($r->all(), [
            "candidate_code" => "required",
            "otp" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 301, 'message' => "Données incomplètes"]);
        if(!Customer::where("candidate_code", $r->input("candidate_code"))->exists())
            return response()->json(['status' => 404, 'message' => "Candidat introuvable"]); 
        $cq = Customer::where("candidate_code", $r->input("candidate_code"))->first();  
        $cq->otp = Hash::make($r->input("otp"));
        $cq->save();    
        $mob_string = substr($cq->mobile_first, 0, 4)."******".substr($cq->mobile_first, strlen($cq->mobile_first) -1, 1);
        return response()->json(['status' => 200, "candidate_code" => $cq->candidate_code, "mobile" => $cq->mobile_first, 'message' => "Un SMS contenant un code temporaire à été envoyé au ".$mob_string]); 
    } 
    public function accessCustomerFile(Request $r) { 
        $v = Validator::make($r->all(), [ 
            "candidate_code" => "required",
            "otp" => "required",
        ]); 
        if($v->fails())
            return response()->json(['status' => 301, 'message' => "Données incomplètes"]);
        if(!Customer::where("candidate_code", $r->input("candidate_code"))->exists())
            return response()->json(['status' => 404, 'message' => "Candidat introuvable"]); 
        $cq = Customer::where("candidate_code", $r->input("candidate_code")); 
        if (!Hash::check($r->input("otp"), $cq->first()->otp))
            return response()->json(['status' => 407, 'message' => "Code incorrecte, vueillez verifier votre SMS"]);;  
        return response()->json(['status' => 200, 
            "origin" => "https://rio.medvieexpert.com/",  
            'patient' =>  
                $cq->with([
                    "spirometrie", 
                    "medecineQuestions", 
                    "visioTest",  
                    "audioTest" ,
                    "company", 
                    "conclusion", 
                    "audioTest", 
                    "visioTest", 
                    "medecineQuestions", 
                    "vaccinProcess", 
                    "spirometrie", 
                    "imResult", 
                    "laboratoryResult", 
                    "laboratoryResult.hemato", 
                    "laboratoryResult.biochimie", 
                    "laboratoryResult.serologie", 
                    "laboratoryResult.ionogramme", 
                    "laboratoryResult.urine", 
                    "laboratoryResult.drugTest", 
                    "laboratoryResult.parasitologie", 
                    "laboratoryResult.ecbu", 
                    "laboratoryResult.hemostase", 
                    "vaccinProcess", 
                    "ecg"
                    ])
                    ->first() 
        ]);
    }
    public function redirectCandidate(Request $r) {
        if(!Auth::check())
            return response()->json(['status' =>500, 'message' => "Aucune session valide"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "candidate_code" => "required",
            "reason" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Donnée(s) invalides"]);
        if(($c = Customer::where("candidate_code", $r->input("candidate_code"))->with("company")->first()) == null)
            return response()->json(['status' => 404, 'message' => 'Candidat introuvable']);
        if($c->status == 0)
            return response()->json(['status' => 0, 'message' => "Vous ne pouvez pas réorienter un candidat non traité"]);
        
        $a = CustomerArchive::create([
            "customer_id" => $c->id,
            "sapId" => $c->sapId,  
            "category" => $c->category,
            "name" => $c->name,
            "gender" => $c->gender,
            "birthdate" => $c->birthdate,
            "candidate_code" => $c->candidate_code,
            "matricule" => $c->matricule,
            "nationality" => $c->nationality,
            "company_id" => $c->company_id,
            "job" => $c->job, 
            "id_file" => $c->id_file,  
            "reason" => $c->reason,
            "address" => $c->address,
            "mobile_first" => $c->mobile_first,
            "mobile_second" => $c->mobile_second,
            "idnumber" => $c->idnumber,
            "idnumber_expire_date" => $c->idnumber_expire_date,
            "email" => $c->email,
            "sos_person_name" => $c->sos_person_name,
            "sos_person_mobile" => $c->sos_person_mobile,
            "sos_person_email" => $c->sos_person_email,
            "sign_consent" => $c->sign_consent, 
            "laboratory_result_id" => $c->laboratory_result_id,  
            "im_result_id" => $c->im_result_id,
            "medical_check_id" => $c->medical_check_id,
            "medecine_questions_id" => $c->medecine_questions_id,
            "spirometrie_id" => $c->spirometrie_id,
            "visio_test_id" => $c->visio_test_id,
            "audio_test_id" => $c->audio_test_id,
            "drug_test_id" => $c->drug_test_id,
            "vaccin_process_id" => $c->vaccin_process_id,
            "parasitologie_id" => $c->parasitologie_id, 
            "ecg_id" => $c->ecg_id,
            "status" => $c->status,
            "user_id" => $c->user_id,
            "validator_id" => $c->validator_id,
            "last_email_sender_id" => $c->last_email_sender_id,
            "last_send_date" => $c->last_send_date, 
        ]);

        $c->reason = $r->input("reason");
        $c->laboratory_result_id = null ;
        $c->im_result_id = null ;
        $c->medecine_questions_id = null;
        $c->spirometrie_id = null;
        $c->visio_test_id = null;
        $c->audio_test_id = null;
        $c->drug_test_id = null;
        $c->vaccin_process_id = null;
        $c->parasitologie_id = null; 
        $c->ecg_id = null;
        $c->status = 0;
        $c->user_id = $r->input("user_id"); 
        $c->validator_id = null;
        $c->last_email_sender_id = null;
        $c->last_send_date = null;
        $c->created_at = Carbon::now(); 
        $c->save();
        $conclusion = Conclusion::where("customer_id", $c->id)->first();
        if($conclusion!=null) {    
            $ca = ConclusionArchive::create([
                    "motif" => $conclusion->motif,
                    "conclusion" => $conclusion->conclusion,
                    "comment" => $conclusion->comment,
                    'mr_recommandation' => $conclusion->mr_recommandation,
                    "mr_conclusion" => $conclusion->mr_conclusion, 
                    "mr_general_state" => $conclusion->mr_general_state, 
                    "customer_archive_id" => $a->id,       
                    "prevention_tips" => $conclusion->prevention_tips, 
                    "user_id" => $conclusion->user_id,
                    "conclusion_id" => $conclusion->id, 
                ]);
            if($ca!=null)  
                $conclusion->delete(); 
        }
        return response()->json(['status' => 200, 'message' => "Orientation réussie"]); 
    } 
    public function setIdFile(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $validator = Validator::make($r->all(), [ 
            "customer_id" => "required",
            'id_file*' => "required", 
            "user_id" => "required",
        ]);
        if($validator->fails())
            return response()->json(['status' => 300, 'message' => 'Erreur de validation des donnees ' . $validator->errors()]);
        if(Auth::user()->id != $r->input("user_id")) 
            return response()->json(['status' => 400, 'message' => "Vous n'avez pas le droit d'effectuer cette opération"]);
        
        $path = $r->file() ? $r->file('id_file')->store('public/customer_id') : null; 
        if($path == null) 
            return response()->json(['status' => 340, 'message' => "Echec de l'opération"]);
        Customer::where("id", $r->input("customer_id"))->update([   
            'id_file' => $path,   
        ]);
        return response()->json(['status' => 200, 'message' => "Opération réussie"]);  
    }
    public function import(Request $r)
    {
        if (!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);

        $v = Validator::make($r->all(), [
            'file'       => 'required|file|mimes:xlsx,xls,csv|max:5120',
            'company_id' => 'required|integer',
            'user_id'    => 'required|integer',
        ]);
        if ($v->fails())
            return response()->json(['status' => 300, 'message' => 'Données invalides : ' . $v->errors()]);

        if (Auth::user()->id != $r->input('user_id'))
            return response()->json(['status' => 400, 'message' => "Accès refusé"]);

        $company = Company::find($r->input('company_id'));
        if (!$company)
            return response()->json(['status' => 404, 'message' => "Entreprise introuvable"]);

        try {
            $import = new \App\Imports\CustomersImport($company, (int)$r->input('user_id'));
            \Maatwebsite\Excel\Facades\Excel::import($import, $r->file('file'));

            return response()->json([
                'status'        => 200,
                'message'       => "Import terminé : {$import->successCount} candidat(s) enregistré(s)",
                'success_count' => $import->successCount,
                'errors'        => $import->errors,
            ]);
        } catch (\Exception $e) {
            return response()->json(['status' => 500, 'message' => "Erreur import : " . $e->getMessage()]);
        }
    }
}  
