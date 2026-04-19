const { faker } = require('@faker-js/faker');

class usersServices {
  constructor() {
    this.users = [];
    this.generate();
  }

  generate() {
    const limit = 20;
    for (let i = 0; i < limit; i++) {
      this.users.push({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        username: faker.internet.username(),
        password: faker.internet.password()
      });
    }
  }

  create(data) {
    const newUser = {
      id: faker.string.uuid(),
      ...data
    };
    this.users.push(newUser);
    return newUser;
  }

  getAll() {
    return this.users;
  }

  getById(id) {
    return this.users.find(user => user.id === id);
  }

  update(id, changes) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) throw new Error('User not found');

    const user = this.users[index];
    this.users[index] = { ...user, ...changes };

    return this.users[index];
  }

  delete(id) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) throw new Error('User not found');

    this.users.splice(index, 1);
    return { message: 'User deleted', id };
  }
}

module.exports = usersServices;