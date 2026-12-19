<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
 public function up(): void {
  Schema::create('admins', function(Blueprint $t){$t->id();$t->string('username')->unique();$t->string('password');$t->string('token_hash',64)->nullable();$t->timestamps();});
  Schema::create('profiles', function(Blueprint $t){$t->id();$t->string('name')->default('Your Name');$t->string('role')->nullable();$t->string('location')->nullable();$t->string('email')->nullable();$t->string('linkedin')->nullable();$t->string('instagram')->nullable();$t->text('intro')->nullable();$t->string('photo_path')->nullable();$t->string('cv_path')->nullable();$t->timestamps();});
  Schema::create('education', function(Blueprint $t){$t->id();$t->string('school');$t->string('degree');$t->string('field')->nullable();$t->string('dates')->nullable();$t->text('description')->nullable();$t->unsignedInteger('sort_order')->default(0);$t->timestamps();});
  Schema::create('skills', function(Blueprint $t){$t->id();$t->string('name');$t->string('group')->nullable();$t->unsignedInteger('sort_order')->default(0);$t->timestamps();});
  Schema::create('experiences', function(Blueprint $t){$t->id();$t->string('role');$t->string('company');$t->string('dates')->nullable();$t->string('location')->nullable();$t->text('description')->nullable();$t->unsignedInteger('sort_order')->default(0);$t->timestamps();});
  Schema::create('categories', function(Blueprint $t){$t->id();$t->string('name')->unique();$t->timestamps();});
  Schema::create('projects', function(Blueprint $t){$t->id();$t->foreignId('category_id')->nullable()->constrained()->nullOnDelete();$t->string('title');$t->string('year',10)->nullable();$t->string('theme',30)->default('olive');$t->text('description')->nullable();$t->string('cover_path')->nullable();$t->string('project_url')->nullable();$t->boolean('published')->default(true);$t->unsignedInteger('sort_order')->default(0);$t->timestamps();});
  Schema::create('gallery', function(Blueprint $t){$t->id();$t->foreignId('project_id')->nullable()->constrained()->nullOnDelete();$t->string('title');$t->string('image_path');$t->text('caption')->nullable();$t->boolean('published')->default(true);$t->unsignedInteger('sort_order')->default(0);$t->timestamps();});
  Schema::create('messages', function(Blueprint $t){$t->id();$t->string('name');$t->string('email');$t->string('subject')->nullable();$t->text('message');$t->string('status')->default('new');$t->timestamps();});
  Schema::create('settings', function(Blueprint $t){$t->id();$t->string('key')->unique();$t->text('value')->nullable();$t->timestamps();});
 }
 public function down(): void { foreach(['gallery','projects','categories','experiences','skills','education','profiles','admins','messages','settings'] as $table) Schema::dropIfExists($table); }
};
