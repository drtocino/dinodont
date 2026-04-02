'use client';

import { useState } from 'react';
import {Schedule} from "@/app/models/schedule";
import {formatMinutesToTime, parseTimeToMinutes} from "@/app/models/time_slot";

interface TimeSlot {
    time: string;
    available: boolean;
}

interface AppointableProps {
    onTimeSelect?: (time: string) => void;
    availableSlots?: TimeSlot[];
}

export default function Appointable({
    onTimeSelect,
    availableSlots = generateDefaultSlots(),
}: AppointableProps) {
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const handleSelectTime = (time: string) => {
        setSelectedTime(time);
        onTimeSelect?.(time);
    };

    return (
        <div className="p-6 max-w-md">
            <h2 className="text-2xl font-bold mb-4">Selecciona una hora</h2>
            <div className="grid md:grid-cols-2 gap-2">
                {availableSlots.map((slot) => (
                    <button
                        key={slot.time}
                        onClick={() => handleSelectTime(slot.time)}
                        disabled={!slot.available}
                        className={`p-3 rounded font-medium transition ${
                            selectedTime === slot.time
                                    ? 'bg-[var(--primary)] text-gray-900'
                                    : slot.available
                                ? 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                    >
                        {slot.time}
                    </button>
                    ))}
            </div>
            {selectedTime && (
                <p className="mt-4 text-green-600 font-semibold">
                    Selected: {selectedTime}
                </p>
            )}
        </div>
    );
}

function generateDefaultSlots(): TimeSlot[] {
    const slots: TimeSlot[] = [];
    for (let hour = 9; hour < 17; hour++) {
        slots.push({
            time: `${hour.toString().padStart(2, '0')}:00`,
            available: Math.random() > 0.3,
        });
    }
    return slots;
}
