const { faker } = require('@faker-js/faker');

class categoriesServices {
  constructor() {
    this.categories = [];
    this.generate();
  }

  generate() {
    const limit = 10;
    for (let i = 0; i < limit; i++) {
      this.categories.push({
        id: faker.string.uuid(),
        categoryName: faker.commerce.department(),
        description: faker.commerce.productDescription(),
        active: faker.datatype.boolean()
      });
    }
  }

  create(data) {
    const newCategory = {
      id: faker.string.uuid(),
      ...data
    };
    this.categories.push(newCategory);
    return newCategory;
  }

  getAll() {
    return this.categories;
  }

  getById(id) {
    return this.categories.find(item => item.id === id);
  }

  update(id, changes) {
    const index = this.categories.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Category not found');

    const category = this.categories[index];
    this.categories[index] = { ...category, ...changes };

    return this.categories[index];
  }

  delete(id) {
    const index = this.categories.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Category not found');

    this.categories.splice(index, 1);
    return { message: 'Category deleted', id };
  }
}

module.exports = categoriesServices;