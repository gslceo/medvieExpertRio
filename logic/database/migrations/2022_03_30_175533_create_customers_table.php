<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema; 

class CreateCustomersTable extends Migration
{ 
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name'); 
            $table->string('gender');            
            $table->dateTime('birthdate');
            $table->string("candidate_code")->nullable();
            $table->string("sapId")->nullable();
            $table->string("category")->nullable();
            $table->string("sub_category")->nullable();  
            $table->string("matricule");   
            $table->string('nationality'); //
            $table->integer('company_id');  
            $table->string('job');
            $table->string('reason'); //
            $table->string('address'); //
            $table->string('mobile_first');    
            $table->string('mobile_second');    
            $table->string('idnumber'); 
            $table->dateTime('idnumber_expire_date');
            $table->string("id_file")->nullable();
            $table->string('email'); 
 
            $table->string('sos_person_name');
            $table->string('sos_person_mobile'); 
            $table->string('sos_person_email');   

            $table->integer("laboratory_result_id")->nullable(); 
            $table->integer("im_result_id")->nullable();
            $table->integer("medical_check_id")->nullable();
            $table->integer("medecine_questions_id")->nullable();
            $table->integer("spirometrie_id")->nullable();
            $table->integer("visio_test_id")->nullable();
            $table->integer("audio_test_id")->nullable();
            $table->integer("drug_test_id")->nullable();
            $table->integer("vaccin_process_id")->nullable(); 
            $table->integer("parasitologie_id")->nullable();
            $table->integer("ecg_id")->nullable();  
 
            $table->integer("status")->default(0);
  
            $table->integer('user_id');  
            $table->integer('validator_id')->nullable();  
            $table->integer('last_email_sender_id')->nullable();  
            $table->dateTime('last_send_date')->nullable();  
            $table->string("link")->nullable();
            $table->string("otp")->nullable();
            
            //NEW
            $table->integer("sign_consent");
            
            $table->timestamps();      
        });
    }
    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down() {
        Schema::dropIfExists('customers');
    }
}
