<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateVisioTestsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('visio_tests', function (Blueprint $table) {
            $table->id();
            $table->string("attached_file")->nullable(); 
            $table->text("comment")->nullable();  
            
            $table->integer('binocular');
            $table->integer('leftsight'); 
            $table->integer('rightsight');
            
            $table->integer('f_binocular'); 
            $table->integer('f_leftsight'); 
            $table->integer('f_rightsight'); 
            
            $table->integer('colorseeing')->nullable(); 
            $table->integer('blowtest')->nullable(); 
            $table->integer('peripheral')->nullable(); 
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
        Schema::dropIfExists('visio_tests');
    }
}
