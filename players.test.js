const { Player, Warrior, Mage, Archer, Dwarf, Demiurge, Crossbowman } = require('./players');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.4);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

test('Игрок бьёт рукой только вблизи', () => {
  const player = new Player(0, 'Лев');
  expect(player.getDamage(1)).toBe(5.5);
  expect(player.getDamage(2)).toBe(0);
  player.takeDamage(105);
  expect(player.life).toBe(0);
  expect(player.isDead()).toBe(true);
});

test('Воин защищён только ниже половины здоровья', () => {
  Math.random.mockReturnValue(0.8);
  const warrior = new Warrior(1, 'Лев');

  warrior.takeDamage(60);
  warrior.takeDamage(10);
  warrior.takeDamage(5);
  expect([warrior.life, warrior.magic]).toEqual([50, 15]);

  warrior.takeDamage(20);
  expect([warrior.life, warrior.magic]).toEqual([45, 0]);
});

test('Маг расходует ману по примеру задания', () => {
  const mage = new Mage(0, 'Ива');
  [50, 20, 10, 20, 20, 10].forEach(damage => mage.takeDamage(damage));
  expect([mage.life, mage.magic]).toEqual([0, 40]);
});

test('Гном снижает каждый шестой удар', () => {
  const dwarf = new Dwarf(2, 'Дуб');
  for (let i = 0; i < 12; i++) {
    dwarf.takeDamage(2);
  }
  expect(dwarf.life).toBe(108);
});

test('Демиург без маны теряет усиление', () => {
  Math.random.mockReturnValue(0.68);
  const mage = new Demiurge(0, 'Ива');
  expect(mage.getDamage(2)).toBeCloseTo(9.6);
  mage.magic = 0;
  expect(mage.getDamage(2)).toBeCloseTo(6.4);
});

test('Стрелки сильнее на предельной дальности', () => {
  const archer = new Archer(0, 'Ян');
  expect(archer.getDamage(1)).toBe(2.5);
  expect(archer.getDamage(3)).toBe(7.5);
  expect(archer.getDamage(4)).toBe(0);
  expect(new Crossbowman(1, 'Лис').getDamage(4)).toBeCloseTo(12.65);
});
