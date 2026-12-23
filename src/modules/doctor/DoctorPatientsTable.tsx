"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type Patient = {
  _id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  doctor: string;
  createdAt: string;
};

type DoctorPatientsTableProps = {
  patients: Patient[];
  onRemove: (patientId: string) => void;
  removingPatientId?: string;
};

export default function DoctorPatientsTable({
  patients,
  onRemove,
  removingPatientId,
}: DoctorPatientsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Patient Name</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Condition</TableHead>
            <TableHead>Registered</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {patients.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center">
                No patients found.
              </TableCell>
            </TableRow>
          ) : (
            patients.map((patient) => {
              const isRemoving = patient._id === removingPatientId;

              return (
                <TableRow key={patient._id}>
                  <TableCell className="font-medium">{patient.name}</TableCell>

                  <TableCell>{patient.age}</TableCell>

                  <TableCell>{patient.gender}</TableCell>

                  <TableCell>{patient.condition}</TableCell>

                  <TableCell>
                    {new Date(patient.createdAt).toLocaleDateString()}
                  </TableCell>

                  <TableCell className="text-right">
                    <Button
                      variant="destructive"
                      size="sm"
                      className="min-h-11 min-w-28"
                      disabled={Boolean(removingPatientId)}
                      aria-busy={isRemoving}
                      onClick={() => onRemove(patient._id)}
                    >
                      {isRemoving ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin"
                          />
                          Removing...
                        </>
                      ) : (
                        <>
                          <Trash2 aria-hidden="true" />
                          Remove
                        </>
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
