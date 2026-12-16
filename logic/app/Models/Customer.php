<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    protected $fillable = [
        "sapId",

        'name',
        'gender',         
        'candidate_code',   
        'birthdate',
        'nationality', // 
        'company_id',
        "link", 
        'job',
	    'category',
        'sub_category',
        'reason',
        'address',
        'mobile_first',   
        "matricule",   
        'mobile_second',    
        "id_file",
        'idnumber',
        'idnumber_expire_date',
        'email',         

        'sos_person_name',
        'sos_person_mobile',
        'sos_person_email',

        "laboratory_result_id",
        "im_result_id",
        "medical_check_id",
        "visio_test_id",
        "audio_test_id",
        "medecine_questions_id",
        "parasitologie_id",
        "spirometrie_id",
        "drug_test_id",
        "vaccin_process_id",
        "ecg_id", 

        "status",  
        "otp",
        "user_id",  
        "validator_id",
        "last_email_sender_id",
        "last_send_date", 
        "sign_consent",
    ];
    public function user(){  
        return $this->belongsTo(User::class);   
    }   
    public function validator() {
        return $this->belongsTo(User::class, "validator_id", "id"); 
    }
    public function lastEmailSender() {
        return $this->belongsTo(User::class, "last_email_sender_id", "id");
    }  
    public function company() {
        return $this->belongsTo(Company::class); 
    }
    public function conclusion() {  
        return $this->hasOne(Conclusion::class);
    }
    public function laboratoryResult() {
        return $this->belongsTo(LaboratoryResult::class); 
    }
    public function spirometrie() {
        return $this->belongsTo(Spirometrie::class); 
    }

    public function medecineQuestions() {
        return $this->belongsTo(MedecineQuestions::class);
    }

    public function parasitologie() {
        return $this->belongsTo(Parasitologie::class);  
    } 

    public function visioTest() {
        return $this->belongsTo(VisioTest::class);
    }
    public function audioTest() {
        return $this->belongsTo(AudioTest::class);
    }
    public function imResult() {
        return $this->belongsTo(ImResult::class); 
    }
    public function vaccinProcesses() {
        return $this->hasMany(VaccinProcess::class); 
    }
    public function vaccinProcess() {
        return $this->belongsTo(VaccinProcess::class); 
    }
    public function medicalCheck() {
        return $this->belongsTo(MedicalCheck::class); 
    }
    public function ecg() {
        return $this->belongsTo(Ecg::class);
    } 
    use HasFactory;
}
