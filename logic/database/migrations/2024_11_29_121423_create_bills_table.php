<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBillsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void 
     */
    public function up()
    {
        Schema::create('bills', function (Blueprint $table) { 
            $table->id();
            $table->integer("total_amount");
            $table->integer("company_id");
            $table->integer("user_id"); 
            $table->integer("paid_amount")->default(0);
            $table->integer("status")->default(0);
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
        Schema::dropIfExists('bills');
    }
}
