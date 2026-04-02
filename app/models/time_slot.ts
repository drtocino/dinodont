export interface TimeSlot {
    time: string; // formatted as HH:MM
    available: boolean;
}

export function parseTimeToMinutes(t: string): number {
    const [hh, mm] = t.split(':').map(Number);
    return hh * 60 + mm;
}

// Format minutes since midnight back to "HH:MM"
export function formatMinutesToTime(mins: number): string {
    const hh = Math.floor(mins / 60);
    const mm = mins % 60;
    return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}`;
}
