"use client";

import { Search, RotateCcw, SlidersHorizontal } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { Patient, PatientDoctor } from "@/src/types/patient.types";

interface PatientFiltersProps {
  patients: Patient[];
  search: string;
  gender: string;
  condition: string;
  doctor: string;
  startDate: string;
  endDate: string;
  onSearchChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onConditionChange: (value: string) => void;
  onDoctorChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onReset: () => void;
}

export default function PatientFilters({
  patients,
  search,
  gender,
  condition,
  doctor,
  startDate,
  endDate,
  onSearchChange,
  onGenderChange,
  onConditionChange,
  onDoctorChange,
  onStartDateChange,
  onEndDateChange,
  onReset,
}: PatientFiltersProps) {
  const conditions = [
    ...new Set(patients.map((patient) => patient.condition).filter(Boolean)),
  ];

  const doctors = [
    ...new Map(
      patients
        .map((patient) => patient.doctor)
        .filter((doctor): doctor is PatientDoctor => Boolean(doctor))
        .map((doctor) => [doctor._id, doctor]),
    ).values(),
  ];

  const parseFilterValue = (value: string | null) =>
    value === null || value === "all" ? "" : value;

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search patients by name..."
          className="h-10 pl-9"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="size-4" />
          <span>Filters</span>
        </div>

        <Select
          value={gender || "all"}
          onValueChange={(value) => onGenderChange(parseFilterValue(value))}
        >
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All genders</SelectItem>
            <SelectItem value="MALE">Male</SelectItem>
            <SelectItem value="FEMALE">Female</SelectItem>
            <SelectItem value="OTHER">Other</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={condition || "all"}
          onValueChange={(value) => onConditionChange(parseFilterValue(value))}
        >
          <SelectTrigger className="h-9 w-[170px]">
            <SelectValue placeholder="Condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All conditions</SelectItem>
            {conditions.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={doctor || "all"}
          onValueChange={(value) => onDoctorChange(parseFilterValue(value))}
        >
          <SelectTrigger className="h-9 w-[190px]">
            <SelectValue placeholder="Doctor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All doctors</SelectItem>
            {doctors.map((item) => (
              <SelectItem key={item._id} value={item._id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="h-9 w-[155px]"
          aria-label="Start date"
        />

        <Input
          type="date"
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          min={startDate || undefined}
          className="h-9 w-[155px]"
          aria-label="End date"
        />

        <div className="ml-auto">
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="mr-2 size-3.5" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
