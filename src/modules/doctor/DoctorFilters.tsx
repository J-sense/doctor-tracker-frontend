"use client";

import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DoctorFiltersProps {
  search: string;
  specialty: string;
  isActive: boolean | undefined;
  isAvailable: boolean | undefined;
  startDate: string;
  endDate: string;
  onSearchChange: (value: string) => void;
  onSpecialtyChange: (value: string) => void;
  onActiveChange: (value: boolean | undefined) => void;
  onAvailabilityChange: (value: boolean | undefined) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onReset: () => void;
}

export default function DoctorFilters({
  search,
  specialty,
  isActive,
  isAvailable,
  startDate,
  endDate,
  onSearchChange,
  onSpecialtyChange,
  onActiveChange,
  onAvailabilityChange,
  onStartDateChange,
  onEndDateChange,
  onReset,
}: DoctorFiltersProps) {
  const statusValue = (value: boolean | undefined) =>
    value === undefined ? "all" : String(value);

  const parseStatus = (value: string | null) =>
    value === null || value === "all" ? undefined : value === "true";

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search doctors by name..."
          aria-label="Search doctors by name"
          className="h-10 pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <SlidersHorizontal className="size-4" />
          <span>Filters</span>
        </div>

        <Input
          value={specialty}
          onChange={(event) => onSpecialtyChange(event.target.value)}
          placeholder="Specialty"
          aria-label="Specialty"
          className="h-9 w-[170px]"
        />

        <Select
          value={statusValue(isActive)}
          onValueChange={(value) => onActiveChange(parseStatus(value))}
        >
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="true">Active</SelectItem>
            <SelectItem value="false">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={statusValue(isAvailable)}
          onValueChange={(value) =>
            onAvailabilityChange(parseStatus(value))
          }
        >
          <SelectTrigger className="h-9 w-[160px]">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All availability</SelectItem>
            <SelectItem value="true">Available</SelectItem>
            <SelectItem value="false">Unavailable</SelectItem>
          </SelectContent>
        </Select>

        <Input
          type="date"
          value={startDate}
          onChange={(event) => onStartDateChange(event.target.value)}
          aria-label="Start date"
          className="h-9 w-[155px]"
        />

        <Input
          type="date"
          value={endDate}
          onChange={(event) => onEndDateChange(event.target.value)}
          min={startDate || undefined}
          aria-label="End date"
          className="h-9 w-[155px]"
        />

        <div className="ml-auto">
          <Button type="button" variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="mr-2 size-3.5" />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
