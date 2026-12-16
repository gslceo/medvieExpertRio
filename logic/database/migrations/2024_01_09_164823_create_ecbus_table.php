<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

use function Ramsey\Uuid\v1;

class CreateEcbusTable extends Migration
{ 
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('ecbus', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id")->nullable();
            $table->string("aspect")->nullable();
            $table->string("couleur")->nullable();
            $table->string("leucocytes")->nullable();
            $table->string("hematies")->nullable();
            $table->string("gram")->nullable(); 
            $table->string("epitheliales")->nullable();
            $table->string("parasites")->nullable();
            $table->string("levure")->nullable();
            $table->string("autres")->nullable();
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
        Schema::dropIfExists('ecbus');
    }
}
