const { faker } = require('@faker-js/faker');

class inventoryMovementsServices {
  constructor() {
    this.movements = [];
    this.generate();
  }

  generate() {
    const limit = 30;
    for (let i = 0; i < limit; i++) {
      this.movements.push({
        id: faker.string.uuid(),
        productId: faker.number.int({ min: 1, max: 50 }),
        movementType: faker.helpers.arrayElement(['IN', 'OUT']),
        quantity: faker.number.int({ min: 1, max: 20 }),
        date: faker.date.recent(),
        description: faker.lorem.sentence()
      });
    }
  }

  create(data) {
    const newMovement = {
      id: faker.string.uuid(),
      date: new Date(),
      ...data
    };
    this.movements.push(newMovement);
    return newMovement;
  }

  getAll() {
    return this.movements;
  }

  getById(id) {
    return this.movements.find(item => item.id === id);
  }

  getByProduct(productId) {
    return this.movements.filter(m => m.productId == productId);
  }

  update(id, changes) {
    const index = this.movements.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Movement not found');

    const movement = this.movements[index];
    this.movements[index] = { ...movement, ...changes };

    return this.movements[index];
  }

  delete(id) {
    const index = this.movements.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Movement not found');

    this.movements.splice(index, 1);
    return { message: 'Movement deleted', id };
  }
}

module.exports = inventoryMovementsServices;