import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TournamentLeaderboardComponent } from './tournament-leaderboard.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TournamentLeaderboardComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div class="container mx-auto">
        <!-- Tab Navigation -->
        <div class="flex justify-center mb-8">
          <div class="bg-slate-800 rounded-lg p-1 inline-flex">
            <button
              (click)="activeTab.set('leaderboard')"
              [class]="
                activeTab() === 'leaderboard'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              "
              class="px-4 py-2 rounded-md font-medium transition-all duration-200"
            >
              Leaderboard
            </button>
          </div>
        </div>

        <!-- Content -->
        @if (activeTab() === 'leaderboard') {
          <app-tournament-leaderboard></app-tournament-leaderboard>
        }
      </div>
    </div>

    <router-outlet />
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('tournamnet');
  protected readonly activeTab = signal<'leaderboard'>('leaderboard');
}
