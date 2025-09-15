"use server";

import { PrismaClient } from "../../../generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function registerUser(form: { name: string; email: string; password: string }) {
  try {
    const existingUser = await prisma.customer.findUnique({
      where: { email: form.email },
    });

    if (existingUser) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(form.password, 10);

    await prisma.customer.create({
      data: {
        name: form.name,
        email: form.email,
        password: hashedPassword,
      },
    });

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, error: "Something went wrong" };
  }
}
