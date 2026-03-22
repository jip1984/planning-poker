"use client";

import { Input } from "@/components/ui/input";

type StoryInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export function StoryInput({ value, onChange, placeholder }: StoryInputProps) {
  return (
    <div className="mt-10">
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-14 text-xl"
      />
    </div>
  );
}
