import { test as base } from '@playwright/test';
import { generateFakeUser } from './fakeuser_fixtures.js';

export const test = base.extend({
  fakeuser: async ({}, use) => {
    const user = generateFakeUser();
    await use(user);
  }
});

export const expect = test.expect;
