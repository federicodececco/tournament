class Match {
  constructor(firstFighter, secondFighter) {
    this.firstFighter = firstFighter;
    this.secondFighter = secondFighter;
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

class ActualFighter {
  constructor(name, power, weapon) {
    this.name = name;
    this.power = power;
    this.weapon = weapon ? weapon : null;
    this.actualPower = 0;
  }
  train() {
    this.actualPower =
      Math.floor(Math.random() * (100 - 1) + 1) +
      this.weapon.power +
      this.power;
  }
}

class ActualWeapon {
  constructor(name, power) {
    this.power = power;
    this.name = name;
  }
}
module.exports = [Match, ActualFighter, ActualWeapon];
