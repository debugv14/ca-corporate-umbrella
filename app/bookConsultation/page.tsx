"use client"

import { Calendar } from "../../components/ui/calendar";
import { useState } from "react";

export default function BookConsultation() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-[#32012F]">Book a Consultation</h2>
      <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
    </div>
  );
}
