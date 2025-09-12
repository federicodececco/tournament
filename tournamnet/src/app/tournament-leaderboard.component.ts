import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TournamentService } from './tournament.service';
import { Fighter } from './tournament.model';
import { IconsComponent } from './icons.component';

@Component({
  selector: 'app-tournament-leaderboard',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  template: `
    <div
      class="max-w-4xl mx-auto p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-2xl"
    >
      <!-- Header -->
      <div class="text-center mb-8">
        <h1
          class="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 bg-clip-text text-transparent"
        >
          Tournament Leaderboard
        </h1>
        <p class="text-slate-300">Battle for supremacy!</p>
      </div>

      <!-- Tournament Winner Banner -->
      @if (tournamentWinner()) {
        <div
          class="mb-8 p-6 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 border border-yellow-400/30 rounded-lg backdrop-blur-sm"
        >
          <div class="flex items-center justify-center space-x-4">
            <div class="text-6xl animate-bounce">
              <app-icons name="crown" size="1x" color="text-yellow-400" />
            </div>
            <div class="text-center">
              <h2 class="text-2xl font-bold text-yellow-400">CHAMPION</h2>
              <p class="text-xl text-white font-semibold">{{ tournamentWinner()!.name }}</p>
              <p class="text-sm text-slate-300">
                Final Power: {{ tournamentWinner()!.actualPower }}
              </p>
            </div>
            <div class="text-6xl animate-bounce">
              <app-icons name="crown" size="1x" color="text-yellow-400" />
            </div>
          </div>
        </div>
      }

      <!-- Controls -->
      <div class="flex justify-center space-x-4 mb-8">
        <button
          (click)="startTournament()"
          class="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 ease-out"
        >
          Start Tournament
        </button>
        <button
          (click)="resetTournament()"
          class="px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 ease-out"
        >
          Reset
        </button>
      </div>

      <!-- Fighters Ranking -->
      <div class="grid gap-4">
        @for (fighter of sortedFighters(); track fighter.name; let i = $index) {
          <div class="group relative">
            <!-- Rank Badge -->
            <div class="absolute -left-2 -top-2 z-10">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg"
                [class]="getRankBadgeClass(i)"
              >
                {{ i + 1 }}
              </div>
            </div>

            <!-- Fighter Card -->
            <div
              class="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition-all duration-300 group-hover:shadow-xl group-hover:transform group-hover:scale-[1.02]"
            >
              <div class="flex items-center justify-between">
                <!-- Fighter Info -->
                <div class="flex items-center space-x-4">
                  <div
                    class="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  >
                    {{ getInitials(fighter.name) }}
                  </div>

                  <div>
                    <h3
                      class="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors"
                    >
                      {{ fighter.name }}
                    </h3>
                    <div class="flex items-center space-x-2 text-sm text-slate-400">
                      <span>Base: {{ fighter.power }}</span>
                      @if (fighter.weapon) {
                        <span>•</span>
                        <span class="text-amber-400"
                          >{{ fighter.weapon.name }} (+{{ fighter.weapon.power }})</span
                        >
                      }
                    </div>
                  </div>
                </div>

                <!-- Power Stats -->
                <div class="text-right">
                  <div class="text-2xl font-bold text-white mb-1">
                    {{ fighter.actualPower }}
                  </div>
                  <div class="w-32 bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      class="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                      [style.width.%]="getPowerPercentage(fighter.actualPower)"
                    ></div>
                  </div>
                  <div class="text-xs text-slate-400 mt-1">Power Level</div>
                </div>
              </div>

              <!-- Winner Indicator -->
              @if (isWinner(fighter)) {
                <div
                  class="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-amber-500/10 rounded-lg pointer-events-none"
                ></div>
                <div class="absolute top-2 right-2 text-yellow-400 animate-pulse">
                  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
              }
            </div>
          </div>
        }
      </div>

      <!-- Tournament Logs -->
      @if (tournamentLogs().length > 0) {
        <div class="mt-8 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-4">
          <h3 class="text-lg font-semibold text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
              />
            </svg>
            Tournament Logs
          </h3>
          <div class="max-h-48 overflow-y-auto space-y-1">
            @for (log of tournamentLogs(); track $index) {
              <div
                class="text-sm text-slate-300 font-mono bg-slate-900/50 px-3 py-1 rounded border-l-2 border-blue-500/50"
              >
                {{ log }}
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      @keyframes bounce {
        0%,
        20%,
        53%,
        80%,
        100% {
          transform: translate3d(0, 0, 0);
        }
        40%,
        43% {
          transform: translate3d(0, -30px, 0);
        }
        70% {
          transform: translate3d(0, -15px, 0);
        }
        90% {
          transform: translate3d(0, -4px, 0);
        }
      }

      .animate-bounce {
        animation: bounce 2s infinite;
      }
    `,
  ],
})
export class TournamentLeaderboardComponent {
  private tournamentService = inject(TournamentService);

  fighters = this.tournamentService.getFighters();
  tournamentWinner = this.tournamentService.getTournamentWinner();

  tournamentLogs = computed(() => this.lastTournamentLogs);
  private lastTournamentLogs: string[] = [];

  sortedFighters = computed(() => {
    return [...this.fighters()].sort((a, b) => b.actualPower - a.actualPower);
  });

  maxPower = computed(() => {
    const fighters = this.fighters();
    return fighters.length > 0 ? Math.max(...fighters.map((f) => f.actualPower)) : 1;
  });

  startTournament(): void {
    const result = this.tournamentService.startTournament();
    this.lastTournamentLogs = result.rounds;
  }

  resetTournament(): void {
    this.tournamentService.resetTournament();
    this.lastTournamentLogs = [];
  }

  getRankBadgeClass(index: number): string {
    const baseClasses =
      'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-lg';

    switch (index) {
      case 0:
        return `${baseClasses} bg-gradient-to-br from-yellow-400 to-yellow-600`;
      case 1:
        return `${baseClasses} bg-gradient-to-br from-slate-300 to-slate-500`;
      case 2:
        return `${baseClasses} bg-gradient-to-br from-amber-600 to-amber-800`;
      default:
        return `${baseClasses} bg-gradient-to-br from-slate-600 to-slate-800`;
    }
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  }

  getPowerPercentage(power: number): number {
    return (power / this.maxPower()) * 100;
  }

  isWinner(fighter: Fighter): boolean {
    const winner = this.tournamentWinner();
    return winner !== null && winner.name === fighter.name;
  }
}
