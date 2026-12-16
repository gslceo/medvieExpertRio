<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateSerologiesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('serologies', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id");
            $table->string("aghbs");
            $table->string("agp26");
            $table->integer("widal_th")->nullable();
            $table->integer("widal_to")->nullable();
            $table->string("widal_comment_th")->nullable();
            $table->string("widal_comment_to")->nullable();
            $table->string("crp"); 
            $table->string("achcv");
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
        Schema::dropIfExists('serologies');
    }
}
