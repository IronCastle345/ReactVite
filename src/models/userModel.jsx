import { faker } from "@faker-js/faker";

export const User = {
    name: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    address: faker.location.streetAddress(),
    phone: faker.phone.number()
}
