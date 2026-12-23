"use client";

import Link from "next/link";
import { Eye, LoaderCircle, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Doctor } from "@/src/types/doctor.types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type DoctorTableProps = {
  doctors: Doctor[];
  isLoading?: boolean;
  deletingDoctorId?: string;
  updatingAvailabilityDoctorId?: string;
  onDelete: (doctorId: string, doctorName: string) => void;
  onAvailabilityChange: (doctorId: string, isAvailable: boolean) => void;
};

export default function DoctorTable({
  doctors,
  isLoading = false,
  deletingDoctorId,
  updatingAvailabilityDoctorId,
  onDelete,
  onAvailabilityChange,
}: DoctorTableProps) {
  return (
    <div className="rounded-xl border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Doctor</TableHead>
            <TableHead>Specialty</TableHead>
            <TableHead>Qualification</TableHead>
            <TableHead>Hospital</TableHead>
            <TableHead>Fee</TableHead>
            <TableHead>Availability</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                Loading doctors...
              </TableCell>
            </TableRow>
          ) : doctors.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={8}
                className="h-24 text-center text-muted-foreground"
              >
                No doctors found.
              </TableCell>
            </TableRow>
          ) : (
            doctors.map((doctor) => (
              <TableRow key={doctor._id}>
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">{doctor.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {doctor.phone}
                    </p>
                  </div>
                </TableCell>

                <TableCell>{doctor.specialty}</TableCell>

                <TableCell>{doctor.qualification}</TableCell>

                <TableCell>{doctor.hospitalOrChamber}</TableCell>

                <TableCell>{doctor.consultationFee}</TableCell>

                <TableCell>
                  <Button
                    type="button"
                    size="sm"
                    variant={doctor.isAvailable ? "secondary" : "outline"}
                    aria-pressed={doctor.isAvailable}
                    disabled={Boolean(updatingAvailabilityDoctorId)}
                    onClick={() =>
                      onAvailabilityChange(
                        doctor._id,
                        !doctor.isAvailable,
                      )
                    }
                  >
                    {updatingAvailabilityDoctorId === doctor._id
                      ? "Updating..."
                      : doctor.isAvailable
                        ? "Available"
                        : "Unavailable"}
                  </Button>
                </TableCell>

                <TableCell>
                  <span
                    className={
                      doctor.isActive
                        ? "text-sm font-medium text-green-600"
                        : "text-sm font-medium text-red-600"
                    }
                  >
                    {doctor.isActive ? "Active" : "Inactive"}
                  </span>
                </TableCell>

                <TableCell>
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      render={
                        <Link
                          href={`/doctors/${doctor._id}`}
                          aria-label={`View ${doctor.name}`}
                        />
                      }
                      nativeButton={false}
                    >
                      <Eye className="size-4" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="outline"
                      size="icon"
                      render={
                        <Link
                          href={`/doctors/${doctor._id}/edit`}
                          aria-label={`Edit ${doctor.name}`}
                        />
                      }
                      nativeButton={false}
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </Button>

                    <Button
                      variant="destructive"
                      size="icon"
                      aria-label={`Delete ${doctor.name}`}
                      disabled={Boolean(deletingDoctorId)}
                      onClick={() => onDelete(doctor._id, doctor.name)}
                    >
                      {deletingDoctorId === doctor._id ? (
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
