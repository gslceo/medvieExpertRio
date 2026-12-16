<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up() {
        Schema::create('users', function (Blueprint $table) { 
            $table->id();
            $table->string('firstname');  
            $table->string('lastname');
            $table->string('mobile')->unique(); 
            $table->string('avatar')->nullable(); 
            $table->string('email')->default('')->nullable();
            $table->integer('role'); 
            $table->integer('company_id')->nullable();
            $table->integer('insurance_company_id')->nullable();
            $table->integer('validationcode')->nullable();    
            $table->integer('status')->default(0);
            $table->timestamp('mobile_verified_at')->nullable();     
            $table->string('password');
            $table->string("signature")->nullable();
            $table->dateTime("last_password_change")->nullable();
            $table->rememberToken();      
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
        Schema::dropIfExists('users');
    }
}
