<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateImResultsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */ 
    public function up()
    {
        Schema::create('im_results', function (Blueprint $table) {
            $table->id();
            $table->string("image_file")->nullable();  
            $table->string("status")->nullable();
            $table->text("result")->nullable();
            $table->text("conclusion")->nullable();   
            $table->integer("user_id");
            $table->integer("last_modified_user_id")->nullable(); 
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
        Schema::dropIfExists('im_results');
    }
}
