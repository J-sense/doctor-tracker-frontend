import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PatientPageHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Patients</h1>
        <p className="text-sm text-muted-foreground">
          Manage and monitor all registered patients.
        </p>
      </div>

      <Button
        render={<Link href="/patients/create" />}
        nativeButton={false}
      >
        <Plus className="mr-2 size-4" aria-hidden="true" />
        Add Patient
      </Button>
    </div>
  );
}
