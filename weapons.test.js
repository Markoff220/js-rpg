const { Bow, Arm, Axe } = require('./weapons');

test('Порог прочности лука', () => {
  const bow = new Bow();
  bow.takeDamage(140);
  expect(bow.getDamage()).toBe(10);

  bow.takeDamage(1);
  expect(bow.getDamage()).toBe(5);

  bow.takeDamage(100);
  expect(bow.durability).toBe(0);
  expect(bow.isBroken()).toBe(true);
  expect(bow.getDamage()).toBe(0);
});

test('Рука не изнашивается', () => {
  const arm = new Arm();
  arm.takeDamage(500);
  expect(arm.getDamage()).toBe(1);
  expect(arm.durability).toBe(Infinity);
});

test('Порог износа секиры считается от 800', () => {
  const axe = new Axe();
  axe.takeDamage(600);
  expect(axe.getDamage()).toBe(13.5);
});
