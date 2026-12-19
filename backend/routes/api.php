<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PortfolioController as Portfolio;
use App\Http\Middleware\AdminToken;
Route::get('/portfolio',[Portfolio::class,'show']);
Route::post('/contact',[Portfolio::class,'contact']);
Route::post('/admin/login',[Portfolio::class,'login']);
Route::middleware(AdminToken::class)->prefix('admin')->group(function(){
 Route::post('/logout',[Portfolio::class,'logout']);
 Route::put('/profile',[Portfolio::class,'saveProfile']);
 Route::post('/upload',[Portfolio::class,'upload']);
 Route::get('/{type}',[Portfolio::class,'index']);
 Route::post('/{type}',[Portfolio::class,'store']);
 Route::put('/{type}/{id}',[Portfolio::class,'update']);
 Route::delete('/{type}/{id}',[Portfolio::class,'destroy']);
});
