<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLaboratoryResultsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('laboratory_results', function (Blueprint $table) {
            $table->id();
            $table->string("attached_file")->nullable();
            $table->text("comment")->nullable();  
            $table->string("sample_code")->nullable();
            $table->string("status");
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
        Schema::dropIfExists('laboratory_results');
    }
}
