<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateVaccinProcessesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('vaccin_processes', function (Blueprint $table) {
            $table->id();
            $table->string("attached_file")->nullable();
            
            $table->string("unit")->default("NA");
            $table->string("label")->default("NA");
            $table->dateTime("first_dose")->nullable();
            $table->dateTime("recall_first")->nullable();
            $table->dateTime("recall_second")->nullable();
            $table->string("type")->default("old");
            $table->integer("customer_id");
             
            $table->text("comment")->nullable();
            
            $table->string("unit_penta")->default("NA");
            $table->string("first_dose_penta")->default("NA");
            $table->string("recall_first_penta")->default("NA");
            $table->string("recall_second_penta")->default("NA");
            $table->string("comment_penta")->default("NA");

            $table->string("unit_coq")->default("NA");
            $table->string("first_dose_coq")->default("NA");
            $table->string("recall_first_coq")->default("NA");
            $table->string("recall_second_coq")->default("NA");
            $table->string("comment_coq")->default("NA");

            $table->string("unit_teta")->default("NA");
            $table->string("first_dose_teta")->default("NA");
            $table->string("recall_first_teta")->default("NA"); 
            $table->string("recall_second_teta")->default("NA");
            $table->string("comment_teta")->default("NA");

            $table->string("unit_diph")->default("NA");
            $table->string("first_dose_diph")->default("NA");
            $table->string("recall_first_diph")->default("NA");
            $table->string("recall_second_diph")->default("NA");
            $table->string("comment_diph")->default("NA");

            $table->string("unit_influ")->default("NA");
            $table->string("first_dose_influ")->default("NA");
            $table->string("recall_first_influ")->default("NA");
            $table->string("recall_second_influ")->default("NA");
            $table->string("comment_influ")->default("NA"); 

            $table->string("unit_typhoid")->default("NA");
            $table->string("first_dose_typhoid")->default("NA");
            $table->string("recall_first_typhoid")->default("NA");
            $table->string("recall_second_typhoid")->default("NA");
            $table->string("comment_typhoid")->default("NA");

            $table->string("unit_meningite")->default("NA");
            $table->string("first_dose_meningite")->default("NA");
            $table->string("recall_first_meningite")->default("NA");
            $table->string("recall_second_meningite")->default("NA");
            $table->string("comment_meningite")->default("NA");

            $table->string("unit_yf")->default("NA");
            $table->string("first_dose_yf")->default("NA");
            $table->string("recall_first_yf")->default("NA");
            $table->string("recall_second_yf")->default("NA");
            $table->string("comment_yf")->default("NA");

            $table->string("unit_bvac")->default("NA");
            $table->string("first_dose_bvac")->default("NA");
            $table->string("recall_first_bvac")->default("NA");
            $table->string("recall_second_bvac")->default("NA");
            $table->string("comment_bvac")->default("NA");

            $table->integer("user_id");  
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
        Schema::dropIfExists('vaccin_processes');
    }
}
