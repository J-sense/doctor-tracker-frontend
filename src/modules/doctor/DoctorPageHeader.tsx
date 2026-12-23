import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DoctorPageHeader() {
  return (
    <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Doctors
        </h1>

        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          Manage clinician profiles and keep your directory up to date.
        </p>
      </div>

      <Button
        render={<Link href="/doctors/create" />}
        nativeButton={false}
        size="lg"
        className="min-h-11 w-full px-4 sm:w-auto"
      >
        <Plus aria-hidden="true" />
        Add doctor
      </Button>
    </header>
  );
}
