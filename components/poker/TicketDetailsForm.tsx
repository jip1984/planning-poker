"use client";

import { Input } from "@/components/ui/input";

type TicketDetailsFormProps = {
  ticketUrl: string;
  ticketTitle: string;
  onTicketUrlChange: (value: string) => void;
  onTicketTitleChange: (value: string) => void;
};

export function TicketDetailsForm({
  ticketUrl,
  ticketTitle,
  onTicketUrlChange,
  onTicketTitleChange,
}: TicketDetailsFormProps) {
  return (
    <div className="mt-10 space-y-4">
      <Input
        type="text"
        placeholder="Add ticket title (e.g., AAB-5534)"
        value={ticketTitle}
        onChange={(e) => onTicketTitleChange(e.target.value)}
        className="h-14 text-lg"
      />
      <Input
        type="url"
        placeholder="Add link to your ticket (e.g., https://your-domain.atlassian.net/browse/AAB-5534)"
        value={ticketUrl}
        onChange={(e) => onTicketUrlChange(e.target.value)}
        className="h-14 text-lg"
      />
    </div>
  );
}
