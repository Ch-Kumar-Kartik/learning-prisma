import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (connectionString === undefined) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function insertUser(username: string, password: string, firstName: string, lastName: string) {
    const res = await prisma.user.create({
        data: {
            email: username,
            password,
            firstName,
            lastName,
        }
    })
}

interface UpdateParams {
    firstName: string;
    lastName: string;
}

async function updateUser(username: string, {
    firstName,
    lastName
}: UpdateParams) {
  const res = await prisma.user.update({
    where: { email: username },
    data: {
      firstName,
      lastName
    }
  });
  console.log(res);
}

async function getUser(username: string) {
    const user = await prisma.user.findFirst({
      where: {
          email: username
      }
    })
    console.log(user);
  }

async function getTodos(userId: number, ) {
  const todos = await prisma.todo.findMany({
      where: {
      userId: userId,
        },
    });
  console.log(todos);
}

async function getTodosAndUserDetails(userId: number, ) {
  const todos = await prisma.todo.findMany({
      where: {
          userId: userId,
      },
      select: {
          user: true,
          title: true,
          description: true
      }
  });
  console.log(todos);
}

export { prisma };
