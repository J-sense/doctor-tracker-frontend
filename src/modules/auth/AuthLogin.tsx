/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import type { LoginInput } from "@/src/zod/auth.validation";
import { loginSchema } from "@/src/zod/auth.validation";
import { loginAction } from "@/src/services/auth.service";
import InputField from "@/components/forms/InputField";
import { toast } from "sonner";

const demoCredentials = {
  email: "admin@doctortracker.local",
  password: "ChangeMe@12345",
};

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: loginAction,

    onSuccess: (result: any) => {
      if (result.success && result.data?.user) {
        router.replace("/");
        toast.success("Login Successful");
      } else if (!result.success) {
        toast.error(result.message);
      }
    },

    onError: (error) => {
      console.error("Login error:", error);

    },
  });

  const onSubmit = (data: LoginInput) => {
    mutate(data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to your account</p>
        </div>

        <InputField
          label="Email address"
          type="email"
          placeholder="name@example.com"
          registration={register("email")}
          error={errors.email?.message}
          autoComplete="email"
          required
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter your password"
          registration={register("password")}
          error={errors.password?.message}
          autoComplete="current-password"
          required
        />

        <section className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <h2 className="text-sm font-semibold text-slate-900">
            Recruiter demo access
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Use these credentials to explore Doctor Tracker.
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            <div>
              <dt className="font-medium text-slate-600">Email</dt>
              <dd className="break-all font-mono text-slate-900">
                {demoCredentials.email}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-600">Password</dt>
              <dd className="font-mono text-slate-900">
                {demoCredentials.password}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={() => {
              setValue("email", demoCredentials.email, {
                shouldValidate: true,
              });
              setValue("password", demoCredentials.password, {
                shouldValidate: true,
              });
            }}
            className="mt-3 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
          >
            Use these credentials
          </button>
        </section>

        <button
          type="submit"
          disabled={isPending}
          className="h-12 w-full rounded-lg bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {isPending ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
