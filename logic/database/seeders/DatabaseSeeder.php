<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();
        DB::table('users')->insert([
            'firstname'=>'Bella',
            'lastname'=>'Bah',
            'mobile'=>'224620000000',
            'role' => 10,  
            'status' => 1, 
            'password' => Hash::make('bonjour19'),
        ]);
    }
}
