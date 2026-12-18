"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { adminLogin } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CircleAlert } from "lucide-react";
import { toast } from "sonner";
import { MARK_SYMBOL } from "@/components/landing/shared/marks";

const label = "text-xs font-semibold uppercase tracking-[0.06em] text-twiga-text";
const field =
  "h-12 w-full border-twiga-text/55 bg-twiga-cream px-4 text-base md:text-base placeholder:text-twiga-text-muted focus-visible:border-twiga-forest focus-visible:ring-twiga-forest";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-12 w-full text-base font-semibold"
    >
      {pending ? "Signing in" : "Sign in"}
    </Button>
  );
}

export function AdminLogin({ loginFailed = false }: { loginFailed?: boolean }) {
  const [error, setError] = useState<string | null>(
    loginFailed ? "Login failed" : null
  );

  async function handleSubmit(formData: FormData) {
    setError(null);
    const result = await adminLogin(formData);

    if (result?.error) {
      setError(result.error);
      toast.error(result.error);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-twiga-cream px-5 text-twiga-text sm:px-10 lg:px-20">
      <svg aria-hidden className="hidden" dangerouslySetInnerHTML={{ __html: MARK_SYMBOL }} />

      <main className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 content-center items-end gap-y-10 py-12 sm:py-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-6">
          <a href="/" className="mb-8 flex items-center gap-4 text-twiga-forest sm:mb-10 sm:gap-5">
            <svg viewBox="0 0 1080 1080" className="h-16 w-16 sm:h-24 sm:w-24" aria-hidden>
              <use href="#twiga-mark" />
            </svg>
            <span className="text-2xl font-semibold sm:text-4xl">Twiga</span>
          </a>
          <h1 className="text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.02em] text-twiga-forest sm:text-5xl lg:text-6xl">
            Welcome back.
          </h1>
        </div>

        <form
          action={handleSubmit}
          className="flex w-full max-w-md flex-col gap-6 md:col-span-6 md:col-start-7 md:max-w-none lg:col-span-5 lg:col-start-8"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="username" className={label}>
              Username
            </Label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className={field}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className={label}>
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={field}
            />
          </div>

          {error && (
            <p role="alert" className="flex items-start gap-2 text-sm text-twiga-text">
              <CircleAlert className="mt-0.5 h-4 w-4 flex-none" aria-hidden />
              {error}
            </p>
          )}

          <SubmitButton />
        </form>
      </main>

      <footer className="mx-auto w-full max-w-5xl border-t border-twiga-text/15 py-6 text-sm text-twiga-text-muted">
        Contact:{" "}
        <a href="mailto:dev@ai.or.tz" className="text-twiga-forest-mid underline underline-offset-2">
          dev@ai.or.tz
        </a>
      </footer>
    </div>
  );
}
