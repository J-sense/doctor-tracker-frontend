"use client";

import Link from "next/link";
import { Eye, LoaderCircle, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Patient } from "@/src/types/patient.types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type PatientTableProps = {
  patients: Patient[];
  deletingPatientId?: string;
  onDelete: (patientId: string, patientName: string) => void;
};

export default function PatientTable({
  patients,
  deletingPatientId,
  onDelete,
}: PatientTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Condition</TableHead>
            <TableHead>Assigned Doctor</TableHead>
            <TableHead>Registered Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {patients.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="h-24 text-center text-muted-foreground"
              >
                No patients found.
              </TableCell>
            </TableRow>
          ) : (
            patients.map((patient) => (
              <TableRow key={patient._id}>
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">
                      ID: {patient._id.slice(-8)}
                    </p>
                  </div>
                </TableCell>

                <TableCell>{patient.age} years</TableCell>

                <TableCell>
                  <span className="capitalize">
                    {patient.gender.toLowerCase()}
                  </span>
                </TableCell>

                <TableCell>
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                    {patient.condition}
                  </span>
                </TableCell>

                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">
                      {patient.doctor?.name || "Data not found"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {patient.doctor?.specialty || "Data not found"}
                    </p>
                  </div>
                </TableCell>

                <TableCell>
                  {new Date(patient.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>

                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/patients/${patient._id}`}
                      aria-label={`View ${patient.name}`}
                      className="inline-flex size-9 items-center justify-center rounded-md border border-input bg-background shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <Eye className="size-4" />
                    </Link>

                    <Link
                      href={`/patients/${patient._id}/edit`}
                      aria-label={`Edit ${patient.name}`}
                      className="inline-flex size-9 items-center justify-center rounded-md border border-input bg-background shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <Pencil className="size-4" />
                    </Link>

                    <Button
                      variant="destructive"
                      size="icon"
                      aria-label={`Delete ${patient.name}`}
                      disabled={Boolean(deletingPatientId)}
                      onClick={() => onDelete(patient._id, patient.name)}
                    >
                      {deletingPatientId === patient._id ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
