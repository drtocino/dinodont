import Appointable from "../ui/appointable";
import {StaticScheduleRepository} from "@/app/data/static.schedule.repository";
import {Day, Schedule} from "@/app/models/schedule";
import {formatMinutesToTime, parseTimeToMinutes, TimeSlot} from "@/app/models/time_slot";

export default async function Appointments() {
    // const repo = process.env.DATA_SOURCE === "supabase" ? ;
    const repo = new StaticScheduleRepository();
    const schedule = await repo.getTodaySchedule();

    const slots = schedule ? generateHalfHourSlots(schedule) : [];


    return (
        <div className="bg-white p-4 text-black">
            <h2 className="text-3xl">Agenda tu cita</h2>
            <div>
                <h2>Today {schedule ? Day[schedule.day] : 'No working schedule'}</h2>
                {schedule && (
                    <div>
                        <div>
                            {schedule.startTime} - {schedule.endTime}
                        </div>
                        <Appointable availableSlots={slots} />
                    </div>
                )}
                {!schedule && (
                    <p>No schedule found for today. Please select another date.</p>
                )}
            </div>
        </div>
    )

    function generateHalfHourSlots(schedule: Schedule, markAvailable = true): TimeSlot[] {
        const slots: TimeSlot[] = [];

        if (!schedule.workingDay) return slots;

        const start = parseTimeToMinutes(schedule.startTime);
        const end = parseTimeToMinutes(schedule.endTime);
        const breakStart = parseTimeToMinutes(schedule.breakStart);
        const breakEnd = parseTimeToMinutes(schedule.breakEnd);

        // iterate by 30 minutes; a slot represents its start time
        for (let t = start; t < end; t += 30) {
            // If slot start is inside the break period, skip it
            if (t >= breakStart && t < breakEnd) continue;
            // Only include slots that start strictly before end time
            if (t >= end) break;
            slots.push({ time: formatMinutesToTime(t), available: markAvailable });
        }

        return slots;
    }
}
