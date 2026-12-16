<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Mail\EmailBulkCertificates;
use App\Mail\EmailCertificate;
use App\Models\Company;
use App\Models\Conclusion;
use App\Models\Customer;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use GuzzleHttp\Client;

class ConclusionController extends Controller {
    public function addConclusion(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Aucune session active']);
        $v = Validator::make($r->all(), [
            "motif" => "required",
            "conclusion" => "required",
            "customer_id" => "required",
            "user_id" => "required",
        ]);  
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, 'message' => "Candidat(e) introuvable"]);
        if(($comp = Company::find($c->company_id)) == null)
            return response()->json(['status' => 404, 'message' => "Société introuvable"]);

        $aptitudeText = "";
        $reasonText = "";

        switch($r->input("conclusion")) {
            case 1 :
                $aptitudeText .= "Apte";
            break;
            case 3 :
                $aptitudeText .= "Apte avec restriction";
            break;
            case 4 :
                $aptitudeText .= "Inapte temporaire";
            break;
            case 5: 
                $aptitudeText .= "Inapte définitif";
            break;
            case 6 :
                $aptitudeText .= "Inapte définitif";
            break;
            case 7 :
                $aptitudeText .= "Apte sous reserve d'une consultation";
            break;
            case 8:
                $aptitudeText .= "Apte";
            break;
            case 10 :
                $aptitudeText .= "Apte avec restriction";
            break;
            case 11 :
                $aptitudeText .= "Apte sous reserve d'une consultation";
            break;
            case 12:
                $aptitudeText .= "Inapte temporaire";
            break;
            case 13:
                $aptitudeText .= "Inapte définitif";
            break;
            case 14:
                $aptitudeText .= "Inapte définitif";
            break;
        }
        switch($r->input('motif')){
            case 0 :
                $reasonText .= "VISITE ANNUELLE";
            break;
            case 1 :
                $reasonText .= "PRE-EMBAUCHE";
            break;
            case 2 :
                $reasonText .= "PERMIS DE TRAVAIL";
            break;
            case 3 :
                $reasonText .= "TRAVAILLEURS JOURNALIERS";
            break;
            case 4 :
                $reasonText .= "VISITE SEMESTRIELLE";
            break; 
        }

        $co = Conclusion::create([
                "motif" => $r->input("motif"),
                "conclusion" => $r->input("conclusion"),
                "comment" => $r->input("comment"), 
                'mr_recommandation' => $r->input("mr_recommandation"),
                "mr_conclusion" => $r->input("mr_conclusion"), 
                "mr_general_state" => $r->input("mr_general_state"),
                "customer_id" => $r->input('customer_id'),   
                //"prevention_tips" => $r->input("prevention_tips"), 
                "user_id" => $r->input("user_id"),
            ]);
/*
        $client = new Client([
                    'base_uri' => 'https://snst-guinee.com/api/v1/dgsst/',
                    'headers' => [
                        'Authorization' => 'Bearer ' . env('SNST_TOKEN'), 
                        'Accept'        => 'application/json',
                        'Content-Type'  => 'application/json',
                    ],
                ]);
        // Lister les codes disponibles
        $response = $client->get('codes/disponibles'); 
        $codes = json_decode($response->getBody(), true);
        $response = $client->post("codes/{$codes['data'][0]['code']}/renseigner", [
                        'json' => [
                            'postulant_nom'         => preg_split('/\s+/', trim($c->name))[0],
                            'postulant_prenom'      => preg_split('/\s+/', trim($c->name))[1],
                            'postulant_sexe'        =>  $c->gender,
                            'postulant_date_naissance' => $c->birthdate->format('Y-m-d'),
                            'postulant_poste_travail' => $c->job,
                            'etablissement_nom'     => $comp->label,
                            'date_consultation'     => $c->created_at->format('Y-m-d'),
                            'type_consultation'     => $reasonText,
                            'medecin_nom'           => 'Dr. Assietou Rachid Camara',
                            'decision_texte'        => $aptitudeText,
                        ],
                    ]);
        $co->snst_code = $codes['data'][0]['code'] ;
        $co->save();
        */

        if(($r->input("conclusion") == "12" || $r->input("conclusion") == 4))
            $c->status = 2;
        else 
            $c->status = 0; 
        $c->save(); 
        return response()->json(['status' => 200, 'message' => 'Ok!', "snst_response" => 0]); 
    }
    public function editConclusion(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Aucune session active']);
        $v = Validator::make($r->all(), [
            "id" => "required",
            "motif" => "required",
            "conclusion" => "required",
            "customer_id" => "required",
            "user_id" => "required",
        ]);  
        if($v->fails())
            return response()->json(['status' => 400, 'message' => 'Formulaire invalide']);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, 'message' => "Candidat(e) introuvable"]);

        if(($comp = Company::find($c->company_id)) == null)
            return response()->json(['status' => 404, 'message' => "Société introuvable"]);

        $aptitudeText = "";
        $reasonText = "";

        switch($r->input("conclusion")) {
            case 1 :
                $aptitudeText .= "Apte";
            break;
            case 3 :
                $aptitudeText .= "Apte avec restriction";
            break;
            case 4 :
                $aptitudeText .= "Inapte temporaire";
            break;
            case 5: 
                $aptitudeText .= "Inapte définitif";
            break;
            case 6 :
                $aptitudeText .= "Inapte définitif";
            break;
            case 7 :
                $aptitudeText .= "Apte sous reserve d'une consultation";
            break;
            case 8:
                $aptitudeText .= "Apte";
            break;
            case 10 :
                $aptitudeText .= "Apte avec restriction";
            break;
            case 11 :
                $aptitudeText .= "Apte sous reserve d'une consultation";
            break;
            case 12:
                $aptitudeText .= "Inapte temporaire";
            break;
            case 13:
                $aptitudeText .= "Inapte définitif";
            break;
            case 14:
                $aptitudeText .= "Inapte définitif";
            break;
        }
        switch($r->input('motif')){
            case 0 :
                $reasonText .= "VISITE ANNUELLE";
            break;
            case 1 :
                $reasonText .= "PRE-EMBAUCHE";
            break;
            case 2 :
                $reasonText .= "PERMIS DE TRAVAIL";
            break;
            case 3 :
                $reasonText .= "TRAVAILLEURS JOURNALIERS";
            break;
            case 4 :
                $reasonText .= "VISITE SEMESTRIELLE";
            break; 
        }

        if(($co = Conclusion::find($r->input("id"))) == null)
            return response()->json(['status' => 404, 'message' => "Conclusion introuvable" ]);

            $co->motif = $r->input("motif");
            $co->conclusion = $r->input("conclusion");
            $co->comment = $r->input("comment");    
            $co->mr_recommandation = $r->input("mr_recommandation");
            $co->mr_conclusion = $r->input("mr_conclusion");
            $co->mr_general_state = $r->input("mr_general_state");
            $co->customer_id = $r->input('customer_id');   
            $co->prevention_tips = $r->input("prevention_tips");  
            $co->user_id = $r->input("user_id");  
            $co->save();

    /*
        $client = new Client([
                    'base_uri' => 'https://snst-guinee.com/api/v1/dgsst/',
                    'headers' => [
                        'Authorization' => 'Bearer ' . env('SNST_TOKEN'),
                        'Accept'        => 'application/json',
                        'Content-Type'  => 'application/json',
                    ],
                ]);
        // Lister les codes disponibles
        $response = $client->get('codes/disponibles'); 
        $codes = json_decode($response->getBody(), true);
        $response = $client->post("codes/{$codes['data'][0]['code']}/renseigner", [
                        'json' => [
                            'postulant_nom'         => preg_split('/\s+/', trim($c->name))[0],
                            'postulant_prenom'      => preg_split('/\s+/', trim($c->name))[1],
                            'postulant_sexe'        =>  $c->gender,
                            'postulant_date_naissance' => $c->birthdate->format('Y-m-d'),
                            'postulant_poste_travail' => $c->job,
                            'etablissement_nom'     => $comp->label,
                            'date_consultation'     => $c->created_at->format('Y-m-d'),
                            'type_consultation'     => $reasonText,
                            'medecin_nom'           => 'Dr. Assietou Rachid Camara',
                            'decision_texte'        => $aptitudeText,
                        ],
                    ]);
        $co->snst_code = $codes['data'][0]['code'] ; 
        $co->save(); 
        */
        if(($r->input("conclusion") == 12 || $r->input("conclusion") == "12" || $r->input("conclusion") == 4 || $r->input("conclusion") == "4"))
            $c->status = 2; 
        else
            $c->status = 0; 
        $c->save();
        return response()->json(['status' => 200, 'message' => 'Ok!', 'snst_response' => 0]);    
    }  
    public function setCertificate(Request $r) { 
        if(!Auth::check())
            return response()->json(['status' => 200, 'message' => 'Aucune session active']);
        if(Auth::user()->role != 901 && Auth::user()->role != 31 && Auth::user()->role != 3 && Auth::user()->role != 101 && Auth::user()->role != 11)
            return response()->json(['status' => 200, 'message' => 'Aucune autorisation']);   
        $v = Validator::make($r->all(), [
                "file*" => "required",
                "customer_id" => "required", 
                "user_id" => "required", 
            ]); 
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]);  
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
             
        if(($conclusion = Conclusion::where("customer_id", $c->id)->first()) == null)
            return response()->json(['status' => '404', 'message' => "Certificat introuvable"]);
        
        $path = $r->file() ? $r->file('file')->store('public/certs/'.$c->company_id) : null; 
        $conclusion->file = $path; 
        $conclusion->save();   
        return response()->json(["status" => 200, 'message' => "Le document à été enregistré"]); 
    }
    public function setCertificatePrinted(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "customer_id" => "required",
        ]);
        if(($c = Customer::find($r->input("customer_id"))) == null) 
            return response()->json(['status' => 404, 'message' => "Candidat introuvable"]);

        //THIS METHOD HAS TO BE REVIEWD TO HAVE CONCLUSION VIA CUSTOMER->CONCLUSION_ID
        if(($ftw = Conclusion::where("customer_id", $c->id)->first()) == null)
            return response()->json(['status' => "404", 'message' => 'Aucune conclusion médicale trouvée']);
        $ftw->printed = 1;
        $ftw->save();
        return response()->json(['status' => 200, 'message' => 'OK']);
    }
    public function deleteLoadedCertificate(Request $r) {
        if(!Auth::check()) 
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "customer_id" => "required",
        ]);
        if(($c = Customer::find($r->input("customer_id"))) == null) 
            return response()->json(['status' => 404, 'message' => "Candidat introuvable"]);

        //THIS METHOD HAS TO BE REVIEWD TO HAVE CONCLUSION VIA CUSTOMER->CONCLUSION_ID
        if(($ftw = Conclusion::where("customer_id", $c->id)->first()) == null)
            return response()->json(['status' => "404", 'message' => 'Aucune conclusion médicale trouvée']);
        File::delete($ftw->file);
        $ftw->file = null;
        $ftw->save();
        return response()->json(['status' => 200, 'message' => 'OK']);
    }
    public function share(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        if(Auth::user()->role!=31 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => "Aucune autorisation"]);
        $v = Validator::make($r->all() , [
            "customer_id" => "required",
            //"cert_file*"=> "required",  
            "user_id" => "required", 
        ]) ; 
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Données incomplètes"]);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, 'message' => 'Candidat introuvable']);
        if($c->status != 1)
            return response()->json(['status' => 305, 'message' => 'Dossier non terminé']);  
        if(($comp = Company::find($c->company_id)) == null) 
            return response()->json(['status' => 405, 'message' => 'Société introuvable']);
        if($comp->email == null) 
            return response()->json(['status' => 306, 'message' => 'Aucune adresse e-mail valide']); 
        if(($conclusion = Conclusion::where("customer_id",$c->id)->first()) == null)    
            return response()->json(['status' => 307, 'message' => "Aucune decision d'apititude"]);    
        if($conclusion->file == null)  
            return response()->json(['status' => 308, 'message' => "Aucun certificat d'apititude"]);    

        Mail::send(new EmailCertificate([ 
            "candidate_code" => $c->candidate_code,
            "candidate_name" => $c->name,  
            "company" => $comp,   
            "cert_file" => $conclusion->file,   
        ])); 
        $conclusion->last_send_by = Auth::user()->id;
        $conclusion->last_send_at = Carbon::now(); 
        $conclusion->save();  
        return response()->json(['status' => 200, 'message' => "Documents envoyés"]);
    }
    public function bulkSendCertificates(Request $r) {
        $companies = Company::orderBy("label", 'ASC')->get();  
        $qb = Customer::whereYear('created_at', "2024")
                        ->whereHas("conclusion", function($q) {
                            $q->whereIn("conclusion", [1 , 3]);
                        }) ;
        echo $qb->toSql(); 
        /*if(count($companies) == 0)  
            return response()->json(['status' => 404, 'message' => "Aucune société dans la liste"]); 
        foreach($companies as $comp) {  
            $files_array = array();
            Customer::where("company_id", $comp->id)    
                ->where('status',1) 
                ->whereHas("conclusion", function($q) {    
                   $q->where("validated_at", ">", Carbon::now()->startOfDay()) 
                       ->where("validated_at", "<=", Carbon::now()->endOfDay())    
                       ->whereNotNull("file")     
                       ->where("last_send_at", null)   
                      ->orWhere("last_send_at", "<", Carbon::now()->subDays(2)) ;
                })    
                ->chunk(20, function($customers) use ($comp, $files_array) {     
                    foreach($customers as $c) {   
                        if(($conclusion = Conclusion::where("customer_id", $c->id)  
                                                        ->where('last_send_at', null)  
                                                        ->whereNotNull("file")->first()
                                                        ) == null)  
                            continue;    
                        array_push($files_array, $conclusion->file);   
                    }    
                    if(count($files_array) > 0) {   
                        Mail::send(new EmailBulkCertificates([
                            "customers" => $customers, 
                            "company" => $comp,   
                            "cert_files" => $files_array,   
                        ]));
                    }   
                });
                //$files_array = array();
        }*/
        //return response()->json(['status' => 200, 'message' => "Documents envoyés"]); 
    }
    public function saveCertificate(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        if(Auth::user()->role!=31 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => "Aucune autorisation"]);
        $v = Validator::make($r->all() , [
            "customer_id" => "required",
            "cert_file*"=> "required",  
            "user_id" => "required",
        ]) ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Données incomplètes"]);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 404, 'message' => 'Candidat introuvable']);
        if($c->status != 1) 
            return response()->json(['status' => 404, 'message' => 'Dossier pas encore validé']); 
        if(($comp = Company::find($c->company_id)) == null) 
            return response()->json(['status' => 405, 'message' => 'Société introuvable']);
        if(($conclusion = Conclusion::where("customer_id",$c->id)->first()) == null)   
            return response()->json(['status' => 307, 'message' => "Aucune decision d'apititude"]);    

        $file_parts = explode(";base64,", $r->input('cert_file'));  
        $file_type_aux = explode("image/", $file_parts[0]);
        $file_base64 = base64_decode($file_parts[1]);  
        $fileName = $c->candidate_code . '.pdf';
        $file_location = $path = "public/certs/".date("m.d.y")."/".$fileName;   
        if(Storage::put($path, $file_base64) != 1) 
            return response()->json(['status' => 500, 'message' => 'Impossible de charger le fichier']); 
        //$conclusion->last_send_by = Auth::user()->id;
        $conclusion->last_send_at = null;     
        $conclusion->file = $file_location; 
        $conclusion->save();    
        return response()->json(['status' => 200, 'message' => "Document sauvegardé"]);
    }
    public function getToSendList($uid) {
        if(!Auth::check()) 
            return response()->json(['status' => 500, "message" => "Aucune session active"]);
        return response()->json(['status' => 200,
            "customers" => Customer::where('status',1) 
                                    ->whereHas("conclusion", function($q) {    
                                        $q->where("validated_at", ">", Carbon::now()->subDays(2))
                                            ->where("validated_at", "<=", Carbon::now()->endOfDay()) 
                                            ->whereNotNull("file") 
                                            ->where("last_send_at", null) 
                                            ->orWhere("last_send_at", "<", Carbon::now()->subDays(1)) ;
                                        })  
                                        ->with(['conclusion', 'company'])
                                        ->get()
                            ]);
    }
    public function getSendReport($uid) {
        
    }
}
