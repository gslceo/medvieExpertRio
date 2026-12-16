<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCoproculturesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('coprocultures', function (Blueprint $table) {
            $table->id();
            $table->integer("laboratory_result_id");
            $table->string("aspect");
            $table->string("leucocytes");
            $table->string("hematies"); 
            $table->string("levures");
            $table->string("parasites"); 
            $table->string("others"); 
            $table->string("culture"); 
            $table->string("conclusion"); 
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
        Schema::dropIfExists('coprocultures');
    }
}
