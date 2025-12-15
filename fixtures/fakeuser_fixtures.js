import { faker } from '@faker-js/faker';

export function generateFakeUser() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const userName = faker.internet.username({ firstName, lastName });
  const email = faker.internet.email({ firstName, lastName });
  const password = faker.internet.password({ length: 10, prefix: "Test@" });

  return {
    firstName,
    lastName,
    userName,
    email,
    password,
    confirmPassword: password
  };
}
