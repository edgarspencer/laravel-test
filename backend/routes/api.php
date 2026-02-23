<?php

use App\Http\Controllers\Blog\IndexController;
use App\Http\Controllers\Blog\ShowController;
use App\Http\Controllers\Blog\StoreController;
use App\Http\Controllers\Blog\UpdateController;
use Illuminate\Support\Facades\Route;

Route::get('/blogs', IndexController::class);
Route::get('/blogs/{blog}', ShowController::class);
Route::post('/blogs', StoreController::class);
Route::put('/blogs/{blog}', UpdateController::class);
