"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

type EstimateDisplayProps = {
  ticketTitle: string;
  ticketUrl: string;
};

export function EstimateDisplay({
  ticketTitle,
  ticketUrl,
}: EstimateDisplayProps) {
  return (
    <div className="mb-8 text-center">
      <h2 className="max-w-3xl break-words text-2xl font-semibold text-slate-900">
        Estimate Ticket: {ticketTitle.trim() || "—"}
      </h2>

      {ticketUrl.trim() && (
        <Button variant="outline" size="sm" className="mt-4" asChild>
          <a href={ticketUrl} target="_blank" rel="noreferrer">
            <ExternalLink className="h-4 w-4" />
            Open ticket
          </a>
        </Button>
      )}
    </div>
  );
}
