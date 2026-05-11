<?php

use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('portfolio');
})->name('home');

Route::get('/projects', function () {
    return view('project-details');
})->name('projects');

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
