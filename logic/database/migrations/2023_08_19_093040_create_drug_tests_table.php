<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDrugTestsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('drug_tests', function (Blueprint $table) {
            $table->id();
            $table->string("attached_file")->nullable();
            $table->text("comment")->nullable();  

            $table->string("alcool");
            $table->string("amphetamine"); 
            $table->string("benzodiazepine");
            $table->string("cannabinoide");
            $table->string("opiace"); 
            $table->string("cocaine"); 
            $table->string("ketamine");  
            $table->string("methamphetamine"); 
            $table->string("barbiluriques");
            $table->string("phenyclidine");
            $table->string("morphine");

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
        Schema::dropIfExists('drug_tests');
    }
}
