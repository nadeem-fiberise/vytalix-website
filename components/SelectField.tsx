"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function SelectField({
  name,
  options,
  placeholder,
  value,
  onChange,
}: {
  name: string;
  options: readonly string[];
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className="site-input flex items-center justify-between gap-3 text-left"
        onClick={() => setOpen((current) => !current)}
      >
        <span className={value ? "text-ink" : "text-[#8a8a8a]"}>{value || placeholder}</span>
        <span aria-hidden className={`text-burgundy transition ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border border-[#eadde2] bg-white py-2 shadow-[0_18px_40px_rgba(36,24,28,0.12)]"
        >
          {options.map((option) => {
            const selected = option === value;
            return (
              <li key={option} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`flex w-full px-4 py-2.5 text-left text-sm max-lg:py-3 max-lg:text-base ${
                    selected ? "bg-[#f6eef1] font-medium text-burgundy" : "text-ink hover:bg-[#f6eef1]"
                  }`}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  {option}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
