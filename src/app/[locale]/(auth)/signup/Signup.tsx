'use client'

import Link from "next/link";
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { registerSchema } from "./Register.schema";
import { Controller, useForm } from 'react-hook-form'
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod'
import { registerapi } from './Register.api'
import toast, { Toaster } from 'react-hot-toast'
import { useRouter } from "next/navigation";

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

export default function Signup({ locale, copy }: { locale: string; copy: SignupCopy }) {
    const { control, handleSubmit } = useForm({
        defaultValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: '',
        },
        resolver: zodResolver(registerSchema)
    })
    const router = useRouter()
    async function handleregister(data: z.infer<typeof registerSchema>) {
      const response = await registerapi(data)
      if (response.message === "success") {
        toast.success(copy.success)
        setTimeout(() => {
          router.push(`/${locale}/login`)
        }, 1000)
      } else {
        toast.error(response.message)
      }
    }

  return (
    <div className="w-full text-start">
      <Toaster />
      <h2 className="text-2xl font-semibold tracking-tight">{copy.title}</h2>
      <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">{copy.subtitle}</p>

      <form className="mt-8" onSubmit={handleSubmit(handleregister)}>
        <FieldGroup className="gap-5">
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  {copy.name}
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="name"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  {copy.email}
                </FieldLabel>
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
                <FieldLabel htmlFor={field.name}>
                  {copy.password}
                </FieldLabel>
                <Input
                  {...field}
                  type="password"
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="new-password"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="rePassword"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  {copy.confirmPassword}
                </FieldLabel>
                <Input
                  {...field}
                  type="password"
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="new-password"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                    {copy.phone}
                </FieldLabel>
                <Input
                  {...field}
                  type="tel"
                  id={field.name}
                  className="h-11 px-3"
                  aria-invalid={fieldState.invalid}
                  autoComplete="tel"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button type="submit" size="lg" className="mt-6 h-11 w-full text-sm">
          {copy.submit}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted-foreground">
        {copy.haveAccount}{" "}
        <Link href={`/${locale}/login`} className="font-medium text-primary hover:underline">
          {copy.signIn}
        </Link>
      </p>
    </div>
  );
}
