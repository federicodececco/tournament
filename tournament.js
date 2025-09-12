const fighters = require('./tournamnet/src/data/fighters');
let weapons = require('./tournamnet/src/data/weapons');
const [Match, ActualFighter, ActualWeapon] = require('./classes');
const { match } = require('assert');

let actualFighters = fighters.map((elem) => {
  let index = Math.floor(Math.random() * weapons.length);
  let weapon = weapons[index];
  weapons.splice(index, 1);

  let fighter = new ActualFighter(elem.name, elem.power, weapon);
  fighter.train();
  return fighter;
});

let tournament = (fighters) => {
  fighters.forEach((fighter) => {
    if (fighter.actualPower === 0) fighter.train();
  });

  console.log(`Round con ${fighters.length} fighter`);

  if (fighters.length === 1) {
    return fighters[0];
  }

  let winners = [];

  for (let i = 0; i < fighters.length; i += 2) {
    if (i + 1 < fighters.length) {
      let match = new Match(fighters[i], fighters[i + 1]);
      match.setWinner();
      winners.push(match.getWinner());
      console.log(
        `${fighters[i].name} vs ${fighters[i + 1].name} -> Vince: ${match.getWinner().name}`,
      );
    } else {
      let robot = { name: 'Robot', actualPower: 4000 };
      let match = new Match(fighters[i], robot);
      match.setWinner();
      winners.push(match.getWinner());
      console.log(
        `${fighters[i].name} vs Robot -> Vince: ${match.getWinner().name}`,
      );
    }
  }

  return tournament(winners);
};

let final = tournament(actualFighters);
console.log(final);
