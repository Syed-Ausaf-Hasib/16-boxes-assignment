<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BoxController;

Route::post('/boxes', [BoxController::class, 'store']);
Route::post('/send-email', [BoxController::class, 'sendEmail']);
