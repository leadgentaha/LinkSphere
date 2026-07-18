<?php

use App\Http\Controllers\PersonController;
use App\Http\Controllers\RelationshipController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application.
|
*/

// People
Route::get('/people', [PersonController::class, 'index']);
Route::post('/people', [PersonController::class, 'store']);
Route::get('/people/search', [PersonController::class, 'search']);
Route::get('/people/favorites', [PersonController::class, 'favorites']);
Route::get('/people/birthdays', [PersonController::class, 'birthdays']);
Route::get('/people/{person}', [PersonController::class, 'show']);
Route::put('/people/{person}', [PersonController::class, 'update']);
Route::delete('/people/{person}', [PersonController::class, 'destroy']);

// Relationships
Route::get('/relationships', [RelationshipController::class, 'index']);
Route::post('/relationships', [RelationshipController::class, 'store']);
Route::get('/relationships/for-person/{personId}', [RelationshipController::class, 'forPerson']);
Route::get('/relationships/{relationship}', [RelationshipController::class, 'show']);
Route::put('/relationships/{relationship}', [RelationshipController::class, 'update']);
Route::delete('/relationships/{relationship}', [RelationshipController::class, 'destroy']);
