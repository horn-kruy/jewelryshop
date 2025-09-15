"use server";

import { PrismaClient } from "../../../generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export async function loginUser(form: { email: string; password: string }) {
  try {
    const user = await prisma.customer.findUnique({
      where: { email: form.email },
    });

    if (!user) return { success: false, error: "Invalid email or password" };

    const isValid = await bcrypt.compare(form.password, user.password);
    if (!isValid) return { success: false, error: "Invalid email or password" };

    return { success: true, user };
  } catch (err) {
    console.error(err);
    return { success: false, error: "Something went wrong" };
  }
}
