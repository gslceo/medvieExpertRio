<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBiochimiesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('biochimies', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id");
            $table->string("glycemie");
            $table->string("uree");
            $table->string("creatinemie");
            $table->string("cholesterol_t");
            $table->string("cholesterol_hdl");
            $table->string("au"); 
            $table->string("cholesterol_ldl");
            $table->string("triglyceride");
            $table->string("gamma_gt");
            $table->string("got");
            $table->string("gpt"); 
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
        Schema::dropIfExists('biochimies');
    }
}
