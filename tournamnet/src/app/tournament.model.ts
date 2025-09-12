export class Fighter {
  name: string;
  power: number;
  weapon: Weapon | null;
  actualPower: number;

  constructor(name: string, power: number, weapon: Weapon | null) {
    this.name = name;
    this.power = power;
    this.weapon = weapon;
    this.actualPower = 0;
  }
  train() {
    this.actualPower =
      Math.floor(Math.random() * (100 - 1) + 1) +
      (this.weapon ? this.weapon.power : 0) +
      this.power;
  }
}
export interface Weapon {
  power: number;
  name: string;
}

export class Match {
  firstFighter: Fighter;
  secondFighter: Fighter;
  winner: Fighter | null;
  constructor(firstFighter: Fighter, secondFighter: Fighter) {
    this.firstFighter = firstFighter;
    this.secondFighter = secondFighter;
    this.winner = null;
  }

  setWinner() {
    this.winner =
      this.firstFighter.actualPower >= this.secondFighter.actualPower
        ? this.firstFighter
        : this.secondFighter;
  }
  getWinner() {
    return this.winner;
  }
}
