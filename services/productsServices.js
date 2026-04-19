const { faker } = require('@faker-js/faker');

class productsServices {
  constructor() {
    this.products = [];
    this.generate();
  }

  generate() {
    const limit = 50;
    for (let i = 0; i < limit; i++) {
      this.products.push({
        id: faker.string.uuid(),
        image: faker.image.url(),
        productName: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: Number(faker.commerce.price()),
        stock: faker.number.int({ min: 0, max: 100 }),
        categoryId: faker.number.int({ min: 1, max: 10 }),
        brandId: faker.number.int({ min: 1, max: 10 })
      });
    }
  }

  create(data) {
    const newProduct = {
      id: faker.string.uuid(),
      ...data
    };
    this.products.push(newProduct);
    return newProduct;
  }

  getAll() {
    return this.products;
  }

  getById(id) {
    return this.products.find(item => item.id === id);
  }

  getByCategory(categoryId) {
    return this.products.filter(p => p.categoryId == categoryId);
  }

  getByBrand(brandId) {
    return this.products.filter(p => p.brandId == brandId);
  }

  update(id, changes) {
    const index = this.products.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Product not found');

    const product = this.products[index];
    this.products[index] = { ...product, ...changes };

    return this.products[index];
  }

  delete(id) {
    const index = this.products.findIndex(item => item.id === id);
    if (index === -1) throw new Error('Product not found');

    this.products.splice(index, 1);
    return { message: 'Product deleted', id };
  }
}

module.exports = productsServices;