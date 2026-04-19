const { faker } = require('@faker-js/faker');

class brandsServices {
    constructor() {
        this.brands = [];
        this.generate();
    }

    generate() {
        const limit = 10;
        for (let i = 0; i < limit; i++) {
            this.brands.push({
                id: faker.string.uuid(),
                brandName: faker.company.name(),
                description: faker.company.catchPhrase(),
                active: faker.datatype.boolean()
            });
        }
    }

    create(data) {
        const newBrand = {
            id: faker.string.uuid(),
            ...data
        };

        this.brands.push(newBrand);
        return newBrand;
    }

    getAll() {
        return this.brands;
    }

    getById(id) {
        return this.brands.find(item => item.id === id);
    }

    update(id, changes) {
        const index = this.brands.findIndex(item => item.id === id);

        if (index === -1) {
            throw new Error('Brand not found');
        }

        const brand = this.brands[index];
        this.brands[index] = { ...brand, ...changes };

        return this.brands[index];
    }

    delete(id) {
        const index = this.brands.findIndex(item => item.id === id);

        if (index === -1) {
            throw new Error('Brand not found');
        }

        this.brands.splice(index, 1);

        return {
            message: 'Brand deleted',
            id
        };
    }
}

module.exports = brandsServices;