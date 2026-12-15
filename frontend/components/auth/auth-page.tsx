"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LoaderCircle, School } from "lucide-react";
import * as api from "@/lib/api";
import type { LoginDto, SignupDto } from "@/lib/api";
import { dashboardPathForRole } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type AuthScreen = "login" | "register";

const emptyRegistration: SignupDto = {
  address: "",
  adminFirstName: "",
  adminLastName: "",
  email: "",
  ministryAccreditationNumber: "",
  motto: "",
  name: "",
  password: "",
  phoneNumber: "",
};

export function AuthPage({ initialScreen }: { initialScreen: AuthScreen }) {
  const router = useRouter();
  const screen = initialScreen;
  const [login, setLogin] = useState<LoginDto>({ email: "", password: "" });
  const [registration, setRegistration] = useState(emptyRegistration);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const loginResult = await api.auth.authControllerLoginV1({
        body: login,
      });
      if (loginResult.error) throw new Error(loginResult.error.message);

      localStorage.setItem("access_token", loginResult.data.access_token);
      const userResult = await api.users.usersControllerFindMeV1({
        auth: loginResult.data.access_token,
      });
      if (userResult.error) {
        localStorage.removeItem("access_token");
        throw new Error(userResult.error.message);
      }

      toast.success("Welcome back");
      router.replace(dashboardPathForRole(userResult.data.role));
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Please check your details and try again.";
      setError(message);
      toast.error("Unable to sign in", { description: message });
    } finally {
      setSubmitting(false);
    }
  }

  async function submitRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (registration.password !== confirmPassword) {
      const message = "The passwords do not match.";
      setError(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    try {
      const result = await api.auth.authControllerSignupV1({
        body: registration,
      });
      if (result.error) throw new Error(result.error.message);

      localStorage.setItem("access_token", result.data.access_token);
      const userResult = await api.users.usersControllerFindMeV1({
        auth: result.data.access_token,
      });
      if (userResult.error) {
        localStorage.removeItem("access_token");
        throw new Error(userResult.error.message);
      }

      toast.success("Your school account is ready");
      router.replace(dashboardPathForRole(userResult.data.role));
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Please review the form and try again.";
      setError(message);
      toast.error("Unable to register your school", { description: message });
    } finally {
      setSubmitting(false);
    }
  }

  const updateRegistration = (field: keyof SignupDto, value: string) => {
    setRegistration((current) => ({ ...current, [field]: value }));
  };

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-10 text-stone-900">
      <section className="mx-auto w-full max-w-2xl rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-800"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-slate-800 text-white">
            <School size={19} />
          </span>
          SchoolOS
        </Link>
        <button
          type="button"
          className="mb-4 flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900"
          onClick={() =>
            screen === "register"
              ? router.push("/login")
              : router.push("/")
          }
        >
          <ArrowLeft size={16} />
          {screen === "register" ? "Back to sign in" : "Back to SchoolOS"}
        </button>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {screen === "login" ? "Sign in to your school" : "Register your school"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          {screen === "login"
            ? "Use the email address and password provided by your school."
            : "Create the school portal and administrator account. Teachers and students are added by a school administrator."}
        </p>

        {screen === "login" ? (
          <form className="mt-7 space-y-4" onSubmit={submitLogin}>
            <label className="block space-y-1.5 text-sm font-medium">
              Email address
              <Input
                type="email"
                autoComplete="username"
                required
                value={login.email}
                onChange={(event) =>
                  setLogin((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                placeholder="you@school.org"
              />
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              Password
              <Input
                type="password"
                autoComplete="current-password"
                required
                value={login.password}
                onChange={(event) =>
                  setLogin((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                placeholder="Enter your password"
              />
            </label>
            {error && (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            <Button className="w-full" type="submit" disabled={submitting}>
              {submitting ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                "Sign in"
              )}
            </Button>
            <p className="rounded-lg bg-stone-50 p-3 text-xs leading-5 text-stone-600">
              Students, teachers, and parents use the email and password issued
              by their school. School Code sign-in and password recovery are
              not supported by the current SchoolOS backend.
            </p>
            <p className="text-center text-sm text-stone-600">
              Setting up a school?{" "}
              <Link className="font-semibold text-slate-800 underline" href="/register">
                Register school
              </Link>
            </p>
          </form>
        ) : (
          <form className="mt-7 space-y-6" onSubmit={submitRegistration}>
            <fieldset className="space-y-4">
              <legend className="mb-3 text-sm font-semibold text-slate-800">
                School details
              </legend>
              <label className="block space-y-1.5 text-sm font-medium">
                Official school name
                <Input
                  required
                  value={registration.name}
                  onChange={(event) =>
                    updateRegistration("name", event.target.value)
                  }
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                School motto
                <Input
                  required
                  value={registration.motto}
                  onChange={(event) =>
                    updateRegistration("motto", event.target.value)
                  }
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                Ministry accreditation number
                <Input
                  required
                  value={registration.ministryAccreditationNumber}
                  onChange={(event) =>
                    updateRegistration(
                      "ministryAccreditationNumber",
                      event.target.value,
                    )
                  }
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                School address
                <Input
                  required
                  value={registration.address}
                  onChange={(event) =>
                    updateRegistration("address", event.target.value)
                  }
                />
              </label>
            </fieldset>

            <fieldset className="space-y-4">
              <legend className="mb-3 text-sm font-semibold text-slate-800">
                Administrator account
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm font-medium">
                  First name
                  <Input
                    required
                    autoComplete="given-name"
                    value={registration.adminFirstName}
                    onChange={(event) =>
                      updateRegistration("adminFirstName", event.target.value)
                    }
                  />
                </label>
                <label className="block space-y-1.5 text-sm font-medium">
                  Last name
                  <Input
                    required
                    autoComplete="family-name"
                    value={registration.adminLastName}
                    onChange={(event) =>
                      updateRegistration("adminLastName", event.target.value)
                    }
                  />
                </label>
              </div>
              <label className="block space-y-1.5 text-sm font-medium">
                Official email address
                <Input
                  type="email"
                  autoComplete="email"
                  required
                  value={registration.email}
                  onChange={(event) =>
                    updateRegistration("email", event.target.value)
                  }
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                Phone number (include country code)
                <Input
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="+234..."
                  value={registration.phoneNumber}
                  onChange={(event) =>
                    updateRegistration("phoneNumber", event.target.value)
                  }
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-sm font-medium">
                  Password
                  <Input
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={registration.password}
                    onChange={(event) =>
                      updateRegistration("password", event.target.value)
                    }
                  />
                </label>
                <label className="block space-y-1.5 text-sm font-medium">
                  Confirm password
                  <Input
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </label>
              </div>
            </fieldset>

            {error && (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            )}
            <Button className="w-full" type="submit" disabled={submitting}>
              {submitting ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <>
                  Create school account <ArrowRight />
                </>
              )}
            </Button>
          </form>
        )}
      </section>
    </main>
  );
}
