<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateConclusionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('conclusions', function (Blueprint $table) {
            $table->id();
            $table->integer("customer_id"); 
            $table->string("motif");
            $table->integer("conclusion");    
            $table->string("comment")->nullable();
            $table->string("prevention_tips")->nullable();    
            $table->string("mr_general_state")->nullable();
            $table->string("mr_conclusion")->nullable();
            $table->string("file")->nullable();
            $table->string("mr_recommandation")->nullable();
            $table->integer("printed")->default(0);     
            $table->dateTime("last_send_at")->nullable();
            $table->integer("last_send_by")->nullable();
            $table->dateTime("validated_at")->nullable();
            $table->integer("user_id"); 
            $table->integer("snst_code")->nullable();

            //NEW
            $table->integer("printed")->default(0);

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
        Schema::dropIfExists('conclusions');
    }
}
