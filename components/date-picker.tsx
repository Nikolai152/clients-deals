"use client";

import { useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { ru } from "react-day-picker/locale";

type DatePickerProps = {
  id: string;
  name: string;
  label: string;
  defaultValue?: string;
  disabled?: boolean;
  allowClear?: boolean;
};

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "UTC",
});

export default function DatePicker({
  id,
  name,
  label,
  defaultValue = "",
  disabled = false,
  allowClear = true,
}: DatePickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);

  const selectedDate = value ? new Date(`${value}T00:00:00.000Z`) : undefined;

  function openCalendar() {
    setIsOpen(true);
    dialogRef.current?.showModal();
  }

  function selectDate(day: Date) {
    setValue(day.toISOString().slice(0, 10));
    dialogRef.current?.close();
  }

  function clearDate() {
    setValue("");
    dialogRef.current?.close();
  }

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input type="hidden" name={name} value={value} disabled={disabled} />

      <button
        id={id}
        type="button"
        onClick={openCalendar}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-controls={`${id}-dialog`}
        className="flex w-full min-w-44 items-center justify-between gap-4 rounded-md border border-slate-300 bg-white px-3 py-2 text-left text-sm hover:bg-slate-50 disabled:cursor-wait disabled:bg-slate-100"
      >
        <span>{selectedDate ? dateFormatter.format(selectedDate) : "Выберите дату"}</span>
        <span aria-hidden="true">▾</span>
      </button>

      <dialog
        id={`${id}-dialog`}
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        onClose={() => setIsOpen(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-sm max-h-[90vh] overflow-y-auto rounded-lg border border-slate-200 bg-white p-4 text-slate-900 backdrop:bg-black/40"
      >
        <h2 id={`${id}-title`} className="mb-4 text-lg font-semibold">
          Выберите дату
        </h2>

        {isOpen && (
          <DayPicker
            mode="single"
            required
            selected={selectedDate}
            onSelect={selectDate}
            defaultMonth={selectedDate}
            startMonth={new Date("0001-01-01T00:00:00.000Z")}
            endMonth={new Date("9999-12-01T00:00:00.000Z")}
            timeZone="UTC"
            locale={ru}
            autoFocus
            className="date-picker mx-auto w-fit"
          />
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-3">
          {allowClear && (
            <button
              type="button"
              onClick={clearDate}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
            >
              Очистить
            </button>
          )}

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Закрыть
          </button>
        </div>
      </dialog>
    </div>
  );
}
