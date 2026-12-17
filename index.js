const { Warrior, Archer, Mage, Dwarf, Crossbowman, Demiurge } = require('./players');

function play(players) {
  let alive = players.filter(player => !player.isDead());

  while (alive.length > 1) {
    for (const player of alive) {
      if (!player.isDead()) {
        player.turn(alive);
      }
    }

    alive = alive.filter(player => !player.isDead());
  }

  const winner = alive[0];
  if (winner) {
    console.log(`Победитель: ${winner.name} (${winner.description}).`);
  }
  return winner;
}

if (require.main === module) {
  play([
    new Warrior(0, 'Лев'),
    new Archer(3, 'Ива'),
    new Mage(6, 'Туман'),

    new Dwarf(9, 'Дуб'),
    new Crossbowman(12, 'Лис'),
    new Demiurge(15, 'Заря')
  ]);
}

module.exports = { play };
