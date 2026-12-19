<?php
namespace Database\Seeders;
use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
class DatabaseSeeder extends Seeder { public function run(): void {
 if(!env('ADMIN_PASSWORD')) throw new \RuntimeException('Set ADMIN_PASSWORD in backend/.env before seeding.');
 Admin::firstOrCreate(['username'=>env('ADMIN_USERNAME','admin')],['password'=>Hash::make(env('ADMIN_PASSWORD'))]);
 DB::table('profiles')->insertOrIgnore(['id'=>1,'name'=>'Your Name','role'=>'Independent designer & creative developer','location'=>'Your city, country','email'=>'hello@example.com','intro'=>'I turn thoughtful ideas into clear, useful digital experiences.','created_at'=>now(),'updated_at'=>now()]);
 foreach(['Brand & digital','Digital product','Art direction'] as $name) DB::table('categories')->insertOrIgnore(['name'=>$name,'created_at'=>now(),'updated_at'=>now()]);
} }
