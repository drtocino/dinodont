"use client";

import { useState } from "react";

interface CalendarProps {
    defaultDate?: Date;
    selectedDate?: Date;           // controlled from parent
    onDateChange?: (date: Date) => void;  // bind back to parent
}

export default function Calendar({
    defaultDate,
    selectedDate,
    onDateChange,
}: CalendarProps) {
    // Internal state for uncontrolled usage (defaultDate)
    const [internalDate, setInternalDate] = useState<Date>(
        defaultDate ?? new Date()
    );

    // Use controlled value if provided, else fall back to internal state
    const currentDate = selectedDate ?? internalDate;

    // const [viewMonth, setViewMonth] = useState(currentDate);

    const handleDateSelect = (date: Date) => {
        if (!selectedDate) {
            setInternalDate(date); // uncontrolled: manage internally
        }
        onDateChange?.(date);    // always notify parent
    };

    return (
        <div>
            <h2>Calendar</h2>
            <p>Selected Date: {currentDate.toDateString()}</p>

        </div>
    )
}
