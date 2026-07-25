<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProgressController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

// Public auth routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'me']);
    
    // Task CRUD routes
    Route::apiResource('tasks', TaskController::class);
    
    // Progress syncing and accumulation
    Route::post('/progress/sync', [ProgressController::class, 'sync']);
    Route::post('/progress/add-xp', [ProgressController::class, 'addXp']);
});
