<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateCompaniesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('label');
            $table->string('logo')->nullable(); 
            $table->integer("short_name")->nullable();
            $table->string('address')->nullable(); 
            $table->string('email')->nullable();  
            $table->string('email_1')->nullable();   
            $table->string('email_2')->nullable();  
            $table->string("activity")->nullable();
            $table->string('email_3')->nullable();  
            $table->string('email_4')->nullable();  
            $table->string('email_5')->nullable();  
            $table->integer('status')->default(0);
            $table->dateTime("last_broadcast_date")->nullable();
            $table->integer("protocole")->nullable(); 
            $table->integer("snst_company_id")->nullable();
            $table->string('telephone');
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
        Schema::dropIfExists('companies');
    }
}
