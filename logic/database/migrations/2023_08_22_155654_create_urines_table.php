<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUrinesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('urines', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id");
            $table->string('sang');
            $table->string('sucre');
            $table->string('albumine'); 
            $table->string("cetonique");
            $table->string("bilirubine");
            $table->string("urobilinogene");
            $table->string("nitrites");
            $table->string("leucocytes");  
            $table->string("densite");
            $table->string("ph");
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
        Schema::dropIfExists('urines');
    }
}
