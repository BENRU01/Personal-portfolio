<?php
namespace App\Http\Middleware;
use App\Models\Admin;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Response;
class AdminToken { public function handle(Request $request, Closure $next): Response { $token=preg_replace('/^Bearer\s+/i','',$request->header('Authorization','')); $admin=Admin::whereNotNull('token_hash')->get()->first(fn($a)=>Hash::check($token,$a->token_hash)); if(!$admin||$admin->updated_at?->lt(now()->subHours(8))){if($admin)$admin->update(['token_hash'=>null]);return response()->json(['message'=>'Unauthenticated'],401);} $request->attributes->set('admin',$admin); return $next($request); } }
