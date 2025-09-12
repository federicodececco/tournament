import { Injectable, signal } from '@angular/core';
import { Fighter, Weapon, Match } from './tournament.model';
const fighters = require('../data/fighters');
const weapons = require('../data/weapons');

@Injectable({
  providedIn: 'root',
})
export class TournamentService {
  private fightersSignal = signal<Fighter[]>([]);
  private tournamentWinner = signal<Fighter | null>(null);
  constructor() {
    this.initializeFighters();
  }
  private initializeFighters(): void {
    const weaponsCp: Weapon[] = [...weapons];
    const actualFighters: Fighter[] = fighters.map((elem: any) => {
      const index = Math.floor(Math.random() * weaponsCp.length);
      const weapon = weaponsCp[index];
      weaponsCp.splice(index, 1);

      const fighter = new Fighter(elem.name, elem.power, weapon);
      fighter.train();
      return fighter;
    });
    this.fightersSignal.set(actualFighters);
  }

  runTournament(): Fighter {
    const fighters = [...this.fightersSignal()];
    const winner = this.tournament(fighters);
    this.tournamentWinner.set(winner);
    return winner;
  }

  private tournament(fighters: Fighter[]): Fighter {
    console.log(`Round con ${fighters.length} fighter`);

    if (fighters.length === 1) {
      return fighters[0];
    }

    const winners: Fighter[] = [];

    for (let i = 0; i < fighters.length; i += 2) {
      if (i + 1 < fighters.length) {
        const match = new Match(fighters[i], fighters[i + 1]);
        match.setWinner();
        const winner = match.getWinner()!;
        winners.push(winner);

        console.log(`${fighters[i].name} vs ${fighters[i + 1].name} -> Vince: ${winner.name}`);
      } else {
        // Fighter dispari: combatte contro un robot
        const robot = this.createRobot();
        const match = new Match(fighters[i], robot);
        match.setWinner();
        const winner = match.getWinner()!;
        winners.push(winner);

        console.log(`${fighters[i].name} vs Robot -> Vince: ${winner.name}`);
      }
    }

    return this.tournament(winners);
  }
  private createRobot(): Fighter {
    const robotWeapon: Weapon = { name: 'Laser', power: 0 };
    const robot = new Fighter('Robot', 4000, null);
    robot.actualPower = 4000;
    return robot;
  }

  getFighters() {
    return this.fightersSignal.asReadonly();
  }

  getTournamentWinner() {
    return this.tournamentWinner.asReadonly();
  }

  startTournament(): { winner: Fighter; rounds: string[] } {
    const logs: string[] = [];
    const originalLog = console.log;

    console.log = (message: string) => {
      logs.push(message);
      originalLog(message);
    };

    const winner = this.runTournament();

    console.log = originalLog;

    return {
      winner,
      rounds: logs,
    };
  }
  resetTournament(): void {
    this.tournamentWinner.set(null);
    this.initializeFighters();
  }
  getStatistics() {
    const fighters = this.fightersSignal();
    const totalPower = fighters.reduce((sum, fighter) => sum + fighter.actualPower, 0);
    const averagePower = fighters.length > 0 ? totalPower / fighters.length : 0;
    const maxPower = fighters.length > 0 ? Math.max(...fighters.map((f) => f.actualPower)) : 0;
    const minPower = fighters.length > 0 ? Math.min(...fighters.map((f) => f.actualPower)) : 0;

    return {
      totalFighters: fighters.length,
      averagePower: Math.round(averagePower),
      maxPower,
      minPower,
      totalPower,
    };
  }
}
