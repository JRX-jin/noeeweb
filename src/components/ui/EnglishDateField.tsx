import { useEffect, useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format, isValid } from 'date-fns';
import { enUS } from 'react-day-picker/locale';
import { Calendar } from 'lucide-react';
import 'react-day-picker/style.css';

function parseYmd(s: string): Date | undefined {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return undefined;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return isValid(d) ? d : undefined;
}

function toYmd(d: Date): string {
  return format(d, 'yyyy-MM-dd');
}

export type EnglishDateFieldProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

/** Single-date field with English month/day labels (react-day-picker + enUS), for FormData via hidden input. */
export function EnglishDateField({ name, value, onChange, className }: EnglishDateFieldProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = parseYmd(value);

  useEffect(() => {
    if (!open) return;
    const onDocMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [open]);

  const display = selected ? format(selected, 'MMM d, yyyy', { locale: enUS }) : '';

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`text-left normal-case cursor-pointer ${className ?? ''}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        lang="en"
      >
        <span
          className={`flex w-full items-center justify-between gap-3 ${!display ? 'text-noee-slate-400' : 'text-noee-slate-900'}`}
        >
          <span>{display || 'Select date'}</span>
          <Calendar size={18} className="shrink-0 text-noee-slate-500" aria-hidden />
        </span>
      </button>
      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-2 rounded-sm border border-noee-slate-100 bg-white p-3 shadow-lg ring-1 ring-noee-slate-100"
          role="dialog"
          aria-label="Pick a date"
          lang="en"
        >
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={(d) => {
              onChange(d ? toYmd(d) : '');
              setOpen(false);
            }}
            locale={enUS}
            defaultMonth={selected ?? new Date()}
            modifiersClassNames={{
              selected: 'rdp-selected-noee',
            }}
          />
          {selected && (
            <button
              type="button"
              className="mt-2 w-full border border-noee-slate-100 py-2 text-center text-xs font-medium text-noee-slate-600 transition-colors hover:bg-noee-slate-50"
              onClick={() => {
                onChange('');
                setOpen(false);
              }}
            >
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
}
