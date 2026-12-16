<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHematologiesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('hematologies', function (Blueprint $table) {
            $table->id();

            $table->integer("laboratory_result_id");

            $table->string("gb"); 
            $table->string("granulocytes");
            $table->string("monocytes");
            $table->string("lymphocytes"); 
            $table->string("hba1c")->nullable(); 
            
            $table->string("gr"); 
            $table->string("vgm");
            $table->string("tcmh");  
            $table->string("ccmh");

            $table->string("hemoglobine");
            $table->string("hematocrite");
            $table->string("plaquette");
            $table->string("groupe"); 
            $table->string("rhesus");   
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
        Schema::dropIfExists('hematologies');
    }
}
