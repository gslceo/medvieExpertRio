<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCustomerArchivesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */ 
    public function up()
    {
        Schema::create('customer_archives', function (Blueprint $table) {
            $table->id();
            $table->string("sapId")->nullable(); 
            $table->integer("customer_id");
            $table->string('name');   
            $table->string('gender')->nullable();            
            $table->dateTime('birthdate');
            $table->integer("category")->default("0");
            $table->string("candidate_code")->nullable();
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
            $table->integer("id_file")->nullable();
            $table->integer("audio_test_id")->nullable();
            $table->integer("drug_test_id")->nullable();
            $table->integer("vaccin_process_id")->nullable(); 
            $table->integer("parasitologie_id")->nullable();
            $table->integer("ecg_id")->nullable();  
 
            $table->integer("status")->default(0);
  
            $table->integer('user_id');  
            $table->integer('validator_id')->nullable();  
            $table->integer('last_email_sender_id')->nullable();  
            $table->integer('last_send_date')->nullable();  
            $table->string("otp")->nullable();
            
            //NEW
            $table->string("sign_consent")->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('customer_archives');
    }
}
