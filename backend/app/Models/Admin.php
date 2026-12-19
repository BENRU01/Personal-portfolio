<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Admin extends Model { protected $fillable=['username','password','token_hash']; protected $hidden=['password','token_hash']; }
