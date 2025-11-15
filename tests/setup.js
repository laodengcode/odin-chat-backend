import prisma from "../src/prisma.js";

beforeAll(async () => {
  await prisma.$connect();
});

beforeEach(async () => {
  // Clean tables
  await prisma.message.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});
