<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBillCustomersTable extends Migration
{
    /** 
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bill_customers', function (Blueprint $table) {
            $table->id(); 
            $table->integer("customer_id"); 
            $table->integer("bill_id");  
            $table->string("category")->default("0");
            $table->string("reason");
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
        Schema::dropIfExists('bill_customers');
    }
}
