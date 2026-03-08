import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { LoginComponent } from '../login/login';
import { Game } from '../game/game';

// Application route configuration
export const routes: Routes = [

  // Login page
  { path: 'login', component: LoginComponent },

  // Main game page
  { path: 'game', component: Game },

  // Default route → redirect to login
  { path: '', redirectTo: 'login', pathMatch: 'full' }

];