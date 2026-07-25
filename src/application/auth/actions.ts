"use server";

import { AuthError } from "next-auth";
import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { db } from "@/infrastructure/db";

export type AuthFormState = {
  message?: string;
  errors?: Record<string, string[]>;
};

const authSchema = z.object({
  email: z.string().email("Informe um e-mail válido.").transform((v) => v.toLowerCase()),
  password: z
    .string()
    .min(8, "Use ao menos 8 caracteres.")
    .max(128, "A senha é muito longa."),
});

const signupSchema = authSchema.extend({
  name: z.string().trim().min(2, "Informe seu nome."),
});

export async function signupAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const ownerEmail = process.env.OWNER_EMAIL?.toLowerCase();
  if (!ownerEmail) return { message: "OWNER_EMAIL ainda não foi configurado." };
  if (parsed.data.email !== ownerEmail) {
    return { message: "Este CoreShift é privado e não aceita novos usuários." };
  }

  const existing = await db.user.findUnique({ where: { email: ownerEmail } });
  if (existing) {
    return { message: "A conta pessoal já foi criada. Entre com sua senha." };
  }

  await db.user.create({
    data: {
      name: parsed.data.name,
      email: ownerEmail,
      passwordHash: await hash(parsed.data.password, 12),
    },
  });

  await signIn("credentials", {
    email: ownerEmail,
    password: parsed.data.password,
    redirect: false,
  });
  redirect("/onboarding");
}

export async function loginAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = authSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  try {
    await signIn("credentials", {
      ...parsed.data,
      redirectTo: "/hoje",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { message: "E-mail ou senha inválidos." };
    }
    throw error;
  }
  return {};
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
