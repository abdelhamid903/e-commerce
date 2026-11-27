"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginSchema } from "./login.shema";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

type SignupCopy = {
  title: string;
  subtitle: string;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  submit: string;
  haveAccount: string;
  signIn: string;
  success: string;
};

export default function Login({
  locale,
  copy,
}: {
  locale: string;
  copy: SignupCopy;
}) {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: "",
      password: "",
      },
    resolver: zodResolver(loginSchema),
  });
  const router = useRouter();
  async function handlelogin(data: z.infer<typeof loginSchema>) {
    const genericError = locale === "ar"
      ? "تعذر تسجيل الدخول. حاول مرة أخرى."
      : "Could not sign in. Please try again.";
    let response;

    try {
      response = await signIn("credentials", {
        ...data,
        redirect: false,
        callbackUrl: `/${locale}`,
      });
    } catch {
      toast.error(genericError);
      return;
    }

    if (response?.ok) {
      toast.success('login successful');
      setTimeout(() => {
        router.push(`/${locale}`);
      }, 1000);
    } else {
      toast.error(
        response?.error === "CredentialsSignin"
          ? locale === "ar"
            ? "تعذر تسجيل الدخول. راجع البيانات وحاول مرة أخرى."
            : "Sign in failed. Check your details and try again."
          : genericError,
      );
    }
  }

  return (
    <div className="w-full text-start">
      <Toaster />
      <h2 className="text-2xl font-semibold tracking-tight">Login</h2>
      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
        {copy.subtitle}
      </p>

      <form className="mt-8" onSubmit={handleSubmit(handlelogin)}>
        <FieldGroup className="gap-5">
          
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>{copy.email}</FieldLabel>
                <Input
                  {...field}
                  type="email"
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="email"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>{copy.password}</FieldLabel>
                <Input
                  {...field}
                  type="password"
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="current-password"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          
        </FieldGroup>

        <Button type="submit" size="lg" className="mt-6 h-11 w-full text-sm">
          {'Login'}
        </Button>
      </form>

      
    </div>
  );
}
