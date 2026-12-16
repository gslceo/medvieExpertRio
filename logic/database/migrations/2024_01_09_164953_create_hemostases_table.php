<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHemostasesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('hemostases', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id")->nullable();
            $table->string("prothrombine")->nullable();
            $table->string("thromboplastine")->nullable();
            $table->string("inr")->nullable(); 
            $table->string("user_id")->nullable(); 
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
        Schema::dropIfExists('hemostases');
    }
}
