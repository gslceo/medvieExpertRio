<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateIonogrammesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('ionogrammes', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id");
            $table->string("calcium");
            $table->string("magnesium");
            $table->string("chlore");
            $table->string("potassium");
            $table->string("sodium"); 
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
        Schema::dropIfExists('ionogrammes');
    }
}
