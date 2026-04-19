const { faker } = require('@faker-js/faker');

class suppliersServices {
  constructor() {
    this.suppliers = [];
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let i = 0; i < limit; i++) {
      this.suppliers.push({
        id: faker.string.uuid(),
        supplierName: faker.company.name(),
        contactName: faker.person.fullName(),
        phone: faker.phone.number(),
        email: faker.internet.email(),
        address: faker.location.streetAddress(),
        active: faker.datatype.boolean()
      });
    }
  }

  create(data) {
    const newSupplier = {
      id: faker.string.uuid(),
      ...data
    };
    this.suppliers.push(newSupplier);
    return newSupplier;
  }

  getAll() {
    return this.suppliers;
  }

  getById(id) {
    return this.suppliers.find(item => item.id === id);
  }

  update(id, changes) {
    const index = this.suppliers.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Supplier not found');

    const supplier = this.suppliers[index];
    this.suppliers[index] = { ...supplier, ...changes };

    return this.suppliers[index];
  }

  delete(id) {
    const index = this.suppliers.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Supplier not found');

    this.suppliers.splice(index, 1);
    return { message: 'Supplier deleted', id };
  }
}

module.exports = suppliersServices;