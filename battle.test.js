const { Warrior, Archer, Player } = require('./players');
const { Knife, Arm } = require('./weapons');

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.4);
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

test('Ход: выбрать слабейшего живого врага, подойти и ударить', () => {
  const hero = new Warrior(6, 'Лев');
  const target = new Archer(3, 'Ива');
  const dead = new Player(5, 'Ян');
  dead.life = 0;
  hero.life = 1;

  hero.turn([hero, dead, new Player(6, 'Дуб'), target]);

  expect(hero.position).toBe(4);
  expect(target.life).toBe(62.5);
  expect(hero.weapon.durability).toBe(495);
});

test('Дальняя атака не изнашивает меч, в упор один двойной удар', () => {
  const hero = new Warrior(0, 'Лев');
  const target = new Archer(2, 'Ива');
  hero.tryAttack(target);
  expect(hero.weapon.durability).toBe(500);
  hero.move(5);
  hero.tryAttack(target);
  expect([target.life, target.position]).toEqual([45, 3]);
});

test('Блок ломает меч, потом нож', () => {
  const hero = new Warrior(0, 'Лев');
  Math.random.mockReturnValue(0.9);
  hero.takeAttack(500);
  expect(hero.weapon).toBeInstanceOf(Knife);
  hero.takeAttack(300);
  expect(hero.weapon).toBeInstanceOf(Arm);
  expect(hero.life).toBe(120);
});

test('Уклонение сохраняет здоровье и оружие', () => {
  const target = new Archer(0, 'Ива');
  Math.random.mockReturnValue(0.79);
  target.takeAttack(30);
  expect([target.life, target.weapon.durability]).toEqual([80, 200]);
});

test('Погибший не ходит, победитель возвращается из play', () => {
  const { play } = require('./index');
  const hero = new Warrior(0, 'Лев');
  const target = new Archer(4, 'Ива');
  target.life = 1;
  expect(play([hero, target])).toBe(hero);
  expect(target.isDead()).toBe(true);
  expect(hero.life).toBe(117.5);
});
