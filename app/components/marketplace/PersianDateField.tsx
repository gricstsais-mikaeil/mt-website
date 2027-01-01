"use client";

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import gregorian from "react-date-object/calendars/gregorian";
import persian_fa from "react-date-object/locales/persian_fa";
import "react-multi-date-picker/styles/layouts/prime.css";

 type PersianDateFieldProps = {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toPersianDigits(value: string) {
  return value.replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

// MT PERSIAN DATE PORTAL V2
export default function PersianDateField({
  value,
  onChange,
  required = false,
}: PersianDateFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const pickerValue = value
    ? new DateObject({ date: value, calendar: gregorian, format: "YYYY-MM-DD" }).convert(persian, persian_fa)
    : undefined;
  const minDate = new DateObject({ date: new Date(), calendar: gregorian }).convert(persian, persian_fa);
  const displayValue = pickerValue ? toPersianDigits(pickerValue.format("YYYY/MM/DD")) : "";

  return (
    <div className="mt-persian-date-field" dir="rtl">
      <DatePicker
        value={pickerValue}
        calendar={persian}
        locale={persian_fa}
        digits={persianDigits}
        format="YYYY/MM/DD"
        minDate={minDate}
        required={required}
        editable={false}
        portal
        zIndex={2147483647}
        calendarPosition="bottom-right"
        offsetY={8}
        scrollSensitive={false}
        hideOnScroll={false}
        containerClassName="mt-persian-date-container"
        className="mt-persian-date-popup"
        onOpen={() => setIsOpen(true)}
        onClose={() => setIsOpen(false)}
        render={(renderedValue, openCalendar) => (
          <button
            type="button"
            className="mt-persian-date-trigger"
            onClick={openCalendar}
            aria-label="انتخاب تاریخ شمسی"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
          >
            <span>{renderedValue || displayValue || "انتخاب تاریخ شمسی"}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7 3v4M17 3v4M3 10h18" />
            </svg>
          </button>
        )}
        onChange={(selected) => {
          if (!selected) return;
          onChange(selected.convert(gregorian).format("YYYY-MM-DD"));
          setIsOpen(false);
        }}
      />
    </div>
  );
}
