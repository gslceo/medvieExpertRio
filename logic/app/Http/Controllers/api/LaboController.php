<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Biochimie;
use App\Models\BloodParasitology;
use App\Models\Coproculture;
use App\Models\Customer;
use App\Models\DrugTest;
use App\Models\Ecbu;
use App\Models\Hematologie;
use App\Models\Hemostase;
use App\Models\Ionogramme;
use App\Models\LaboratoryResult;
use App\Models\Parasitologie;
use App\Models\Sample;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use App\Models\QueueItem;
use App\Models\Serologie;
use App\Models\Urine;
use App\Models\User;

use function PHPUnit\Framework\returnSelf;

class LaboController extends Controller {
    public function __construct(){
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune autorisation"]);     
        
        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
    }
    public function setLaboData(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);

        $v = Validator::make($r->all(), [
            "attached_file*" => "required", 
            "comment" => "required",  
            "customer_id" => "required",
            "user_id" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        
        $path = $r->file() ? $r->file('attached_file')->store('public/lab/'.$c->company_id.'/') : null;
        $lr = LaboratoryResult::create([ 
            "comment" => $r->input("comment"),
            "attached_file" => $path, 
            "user_id" => $r->input("user_id")
        ]); 
        $c->laboratory_result_id = $lr->id;  
        $c->save(); 
        return response()->json(["status" => 200, 'message' => "Le questionnnaire à été enregistré"]); 
    }
    public function setIonogramme(Request $r) { 
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 901)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
            $v = Validator::make($r->all(), [ 
                "customer_id" => "required",
                "user_id" => "required",
                "calcium" => "required",
                "magnesium" => "required",
                "chlore" => "required",
                "potassium" => "required", 
                "sodium" => "required", 
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();  
        $i = Ionogramme::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id,
            "calcium" => $r->input("calcium"),
            "magnesium" => $r->input("magnesium"),
            "chlore" => $r->input("chlore"),
            "potassium" => $r->input("potassium"),
            "sodium" => $r->input("sodium"), 
            "user_id" => $r->input("user_id"),
        ]);
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setBloodParasitology(Request $r) { 
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 901)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
            $v = Validator::make($r->all(), [ 
                "customer_id" => "required",
                "ge" => "required", 
                "user_id" => "required", 
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();  
        if($r->input("ge" == 0)) {
            $i = BloodParasitology::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
                "laboratory_result_id" => $c->laboratory_result_id,
                "ge" => $r->input("ge"), 
                "user_id" => $r->input("user_id"),
            ]); 
        }else {
            $i = BloodParasitology::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id,
            "ge" => $r->input("ge"),
            "dp" => $r->input("dp"),
            "tdr" => $r->input("tdr"), 
            "user_id" => $r->input("user_id"),
        ]); 
        }
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistrés"]); 
    }
    public function setUrine(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 901)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);

            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                'sang' => "required",
                'sucre' => "required",
                'albumine' => "required",
                "cetonique" => "required",
                "bilirubine" => "required",
                "urobilinogene" => "required",
                "nitrites" => "required",
                "leucocytes" => "required",
                "densite" => "required",
                "ph" => "required",
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();
        $u = Urine::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id ,
            'sang' => $r->input("sang"), 
            'sucre' => $r->input("sucre"),
            'albumine' => $r->input("albumine"), 

            "cetonique" => $r->input("cetonique"), 
            "bilirubine" => $r->input("bilirubine"),
            "urobilinogene" => $r->input("urobilinogene"),
            "nitrites" => $r->input("nitrites"),
            "leucocytes" => $r->input("leucocytes"),
            "densite" => $r->input("densite"), 
            "ph" => $r->input("ph"),

            "user_id" => $r->input("user_id"),
        ]);  
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setSerologie(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        //if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
          //  return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);        

            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                "aghbs" => "required",
                "achcv" => "required",
                "agp26" => "required",
                "crp" => "required",
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide ".$v->errors()]); 
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();

        $s = Serologie::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id ,
            "aghbs" => $r->input("aghbs"),
            "agp26" => $r->input("agp26"),
            "achcv" => $r->input("achcv"), 
            "crp" => $r->input("crp"),  
            "widal_comment_th" => $r->input("widal_comment_th") == "undefined" ? "" : $r->input("widal_comment_th"),
            "widal_comment_to" => $r->input("widal_comment_to") == "undefined" ? "" : $r->input("widal_comment_to"),
            "user_id" => $r->input("user_id"), 
        ]);
        if($r->input("widal_th") != 'undefined' && $r->input("widal_th") != 'null')
            $s->widal_th = $r->input("widal_th");
        if($r->input("widal_to") != 'undefined' && $r->input("widal_to") != 'null') 
            $s->widal_to = $r->input("widal_to") ; 

        if($r->input("achcv") != "undefined" and $r->input("achcv") != null and $r->input("achcv") != "null") 
            $s->achcv = $r->input("achcv");
        $s->save(); 
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setHemato(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        //CHECK PERMISSION   
        //if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
          //  return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                "gb" => "required", 
                "granulocytes" => "required",
                "monocytes" => "required",
                "lymphocytes" => "required",
                "gr" => "required",
                "vgm" => "required",
                "tcmh" => "required",
                "ccmh" => "required",
                "hemoglobine" => "required",
                "hematocrite" => "required",  
                "plaquette" => "required",
                "groupe" => "required",
                "rhesus" => "required",
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();

        $h = Hematologie::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id,
            "gb" => $r->input("gb"),
            "granulocytes" => $r->input("granulocytes"),
            "monocytes" => $r->input("monocytes"),
            "lymphocytes" => $r->input("lymphocytes"),
            "gr" => $r->input("gr"),
            "vgm" => $r->input("vgm"),
            "tcmh" => $r->input("tcmh"),
            "ccmh" => $r->input("ccmh"),
            "hemoglobine" => $r->input("hemoglobine"),  
            "hematocrite" => $r->input("hematocrite"),
            "plaquette" => $r->input("plaquette"),
            "groupe" => $r->input("groupe"),
            "hba1c" => $r->input("hba1c"),  
            "rhesus" => $r->input("rhesus"),   
            "user_id" => $r->input("user_id"),
        ]);
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setCopro(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);
        //CHECK PERMISSION   
        //if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
          //  return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                "aspect" => "required",
                "leucocytes" => "required",
                "hematies" => "required", 
                "levures" => "required",
                "parasites" => "required",
                "others" => "required",
                "culture" => "required",
                "conclusion" => "required",  
            ]); 
        if($v->fails()) 
                return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) { 
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();
        $c = Coproculture::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id,
            "aspect" => $r->input("aspect"),
            "leucocytes" => $r->input("leucocytes"),
            "hematies" => $r->input("hematies"), 
            "levures" => $r->input("levures"),
            "parasites" => $r->input("parasites"), 
            "others" => $r->input("others"), 
            "culture" => $r->input("culture"),
            "conclusion" => $r->input("conclusion"),  
            "user_id" => $r->input("user_id"),
        ]);  
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setBiochimie(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 901)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);

            $v = Validator::make($r->all(), [
                "customer_id" => "required",
                "user_id" => "required",
                "glycemie" => "required",
                "uree" => "required",
                "creatinemie" => "required",
                "cholesterol_t" => "required",
                "au" => "required",
                "cholesterol_hdl" => "required",
                "cholesterol_ldl" => "required",
                "triglyceride" => "required",
                "gamma_gt" => "required",
                "got" => "required",
                "gpt" => "required",
            ]);
        if($v->fails())
                return response()->json(['status' => 300, "message" => "Formulaire invalide ".$v->errors()]); 
    
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
        if($c->laboratory_result_id == null) {
            $l = LaboratoryResult::create([
                "user_id" => $r->input("user_id"),
            ]);
            $c->laboratory_result_id = $l->id;
        } 
        $c->save();

        $b = Biochimie::updateOrCreate(["laboratory_result_id" => $c->laboratory_result_id],[
            "laboratory_result_id" => $c->laboratory_result_id,  
            "glycemie" => $r->input("glycemie"),
            "uree" => $r->input("uree"),
            "creatinemie" => $r->input("creatinemie"),
            "cholesterol_t" => $r->input("cholesterol_t"),
            "cholesterol_hdl" => $r->input("cholesterol_hdl"),
            "cholesterol_ldl" => $r->input("cholesterol_ldl"),
            "triglyceride" => $r->input("triglyceride"),
            "au" => $r->input("au"),
            "gamma_gt" => $r->input("gamma_gt"),
            "got" => $r->input("got"),
            "gpt" => $r->input("gpt"), 
            "user_id" => $r->input("user_id"), 
        ]); 
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setParasitologie(Request $r){
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);

        $v = Validator::make($r->all(), [
            "aspect" => "required",
            "color" => "required",
            "result" => "required",
            "customer_id" => "required",   
            "user_id" => "required",
        ]);   
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
            if($c->laboratory_result_id == null) {
                $l = LaboratoryResult::create([
                    "user_id" => $r->input("user_id"),
                ]);
                $c->laboratory_result_id = $l->id;  
            } 
        $c->save();
        
        $pr = Parasitologie::where("laboratory_result_id", $c->laboratory_result_id)->first();

        if($pr==null) {
            $p = Parasitologie::create([   
                "laboratory_result_id" => $c->laboratory_result_id,  
                "aspect" => $r->input("aspect"),    
                "color" => $r->input("color"),
                "result" => $r->input("result"),  
                "user_id" => $r->input("user_id")
            ]);  
        }else{
            $p = Parasitologie::where("id", $pr->id)
                ->update([   
                "laboratory_result_id" => $pr->laboratory_result_id,  
                "aspect" => $r->input("aspect"),    
                "color" => $r->input("color"),
                "result" => $r->input("result"),   
                "user_id" => $r->input("user_id")
            ]);    
        }
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setEcbu(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
            return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);    

        $v = Validator::make($r->all(), [
            "aspect" => "required",
            "couleur" => "required",   
            "leucocytes" => "required",
            "hematies" => "required",
            "epitheliales" => "required",
            "parasites" => "required",
            "gram" => "required",
            "levure" => "required",
            "autres" => "required", 
            "user_id" => "required",
        ]);   
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide ".$v->errors()]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
            if($c->laboratory_result_id == null) {
                $l = LaboratoryResult::create([
                    "user_id" => $r->input("user_id"),
                ]);
                $c->laboratory_result_id = $l->id;  
            } 
        $c->save();
        
        $pr = Ecbu::where("laboratory_result_id", $c->laboratory_result_id)->first();

        if($pr==null) {
            $p = Ecbu::create([   
                "laboratory_result_id" => $c->laboratory_result_id,  
                "aspect" => $r->input("aspect"),    
                "color" => $r->input("couleur"), 
                "leucocytes" => $r->input("leucocytes"),
                "hematies" => $r->input("hematies"),
                "epitheliales" => $r->input("epitheliales"),
                "parasites" => $r->input("parasites"),
                "levure" => $r->input("levure"),
                "gram" => $r->input("gram"), 
                "autres" => $r->input("autres"),  
                "user_id" => $r->input("user_id")
            ]);  
        }else{
            $p = Ecbu::where("id", $pr->id)
                ->update([   
                "laboratory_result_id" => $pr->laboratory_result_id,  
                "aspect" => $r->input("aspect"),    
                //"color" => $r->input("couleur"),    
                "leucocytes" => $r->input("leucocytes"),  
                "hematies" => $r->input("hematies"),   
                "epitheliales" => $r->input("epitheliales"),
                "parasites" => $r->input("parasites"),  
                "levure" => $r->input("levure"),
                "autres" => $r->input("autres"),  
                "user_id" => $r->input("user_id")
            ]);    
        }
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]); 
    }
    public function setHemostase(Request $r) {
        if(!Auth::check() || Auth::user()->id!=$r->input("user_id"))
            return response()->json(['status' => 500, "message" => "Utilisateur non identifié"]);

        //CHECK PERMISSION   
        //if(Auth::user()->role != 2 && Auth::user()->role != 21 && Auth::user()->role != 10)
            //return response()->json(['status' => 505, 'message' => "Aucune autorisation"]);
        
        $v = Validator::make($r->all(), [ 
            "prothrombine" => "required",
            "thromboplastine" => "required",
            "inr" => "required",
            "user_id" => "required",
        ]);   
        if($v->fails())
            return response()->json(['status' => 300, "message" => "Formulaire invalide"]); 

        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
            if($c->laboratory_result_id == null) {
                $l = LaboratoryResult::create([
                    "user_id" => $r->input("user_id"),
                ]);
                $c->laboratory_result_id = $l->id;  
            } 
        $c->save();
        
        $pr = Hemostase::where("laboratory_result_id", $c->laboratory_result_id)->first();

        if($pr==null) {
            $p = Hemostase::create([   
                "laboratory_result_id" => $c->laboratory_result_id,  
                "prothrombine" => $r->input("prothrombine"),
                "thromboplastine" => $r->input("thromboplastine"),
                "inr" => $r->input("inr"),
                "user_id" => $r->input("user_id")
            ]);  
        }else{
            $p = Hemostase::where("id", $pr->id)
                ->update([   
                "laboratory_result_id" => $c->laboratory_result_id,  
                "prothrombine" => $r->input("prothrombine"),
                "thromboplastine" => $r->input("thromboplastine"),
                "inr" => $r->input("inr"),
                "user_id" => $r->input("user_id")
            ]);     
        }
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]);   
    }
    public function getSample($user_id) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $rc = LaboratoryResult::count();
        $sampleid = date('y').date('m').sprintf("%03d", $rc);    
        return response()->json(['status' => 200, "sampleid" => $sampleid + 1]);  
    }
    public function makeSample(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => "Aucune session active"]);
        $v = Validator::make($r->all(), [
            "user_id" => "required",
            "customer_id" => "required",
            "sample_code" => "required",
        ]);
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Erreur de validation ".$v->errors()]);
            if(($c = Customer::find($r->input("customer_id"))) == null)
                return response()->json(['status' => '404', 'message' => "Candidat(e) introuvable"]);
            if($c->laboratory_result_id == null) {
                $l = LaboratoryResult::create([
                    "user_id" => $r->input("user_id"),
                ]); 
                $c->laboratory_result_id = $l->id;  
                $l->sample_code = $r->input("sample_code");
                $l->save();
            } 
        $c->save(); 
        return response()->json(["status" => 200, 'message' => "Les données ont été enregistré"]);  
    }
    public function validateResultSet(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Session invalide']) ;
        if(Auth::user()->role != 21 && Auth::user()->role != 901) 
            return response()->json(['status' => 501, 'message' => 'Aucune autorisation']);
        $v = Validator::make($r->all(), [ 
            "customer_id" => "required",
            "laboratory_result_id" => "required",
        ])   ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Donnees invalides"]);
        if(($res = LaboratoryResult::find($r->input("laboratory_result_id"))) == null)
            return response()->json(['status' => 404, 'message' => 'Resultats indisponibles']);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 405, 'message' => 'Candidat introuvable']); 
        
        //RES CHECKING
       /* if(!Biochimie::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Hematologie::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Urine::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Ionogramme::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!DrugTest::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Serologie::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Parasitologie::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Hemostase::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);
        if(!Ecbu::where("laboratory_result_id", $r->input("laboratory_result_id"))->exists())
            return response()->json(['status' => 404, 'message' => "Un ou plusieurs résultat(s) manquant(s)"]);*/

        $res->status = 1;
        $res->save();
        return response()->json(['status' => 200, 'message' => "Ensemble de resultats validés avec succès"]);
    }
    public function invalidateResultSet(Request $r) {
        if(!Auth::check())
            return response()->json(['status' => 500, 'message' => 'Session invalide']) ;
        if(Auth::user()->role != 21 && Auth::user()->role != 901)   
            return response()->json(['status' => 501, 'message' => 'Aucune autorisation']);
        $v = Validator::make($r->all(), [
            "customer_id" => "required",
            "laboratory_result_id" => "required", 
        ])   ;
        if($v->fails())
            return response()->json(['status' => 300, 'message' => "Donnees invalides"]);
        if(($res = LaboratoryResult::find($r->input("laboratory_result_id"))) == null)
            return response()->json(['status' => 404, 'message' => 'Resultats indisponibles']);
        if(($c = Customer::find($r->input("customer_id"))) == null)
            return response()->json(['status' => 405, 'message' => 'Candidat introuvable']);
        $res->status = 0;
        $res->save(); 
        return response()->json(['status' => 200, 'message' => "Ensemble de resultats a été invalidés"]);
    }
}
