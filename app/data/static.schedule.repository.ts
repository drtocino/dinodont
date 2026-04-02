import {ScheduleRepository} from "@/app/repositories/schedule.repository";
import {Day, Schedule} from "@/app/models/schedule";

export class StaticScheduleRepository implements ScheduleRepository {
    fullSchedule: Schedule[] = [
        {
            id: 1,
            day: Day.MONDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        },
        {
            id: 2,
            day: Day.TUESDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        },
        {
            id: 3,
            day: Day.WEDNESDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        },
        {
            id: 4,
            day: Day.THURSDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        },
        {
            id: 5,
            day: Day.FRIDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        },
        {
            id: 6,
            day: Day.SUNDAY,
            workingDay: true,
            startTime: '09:00',
            endTime: '17:00',
            breakStart: '12:00',
            breakEnd: '14:00',
        }
    ];

    getTodaySchedule(): Promise<Schedule> {
        console.log(new Date(Date.now()).getDay());
        return Promise.resolve(this.fullSchedule.find(s => s.day.valueOf() === new Date(Date.now()).getDay())!);
    }
    getSchedule(): Promise<Schedule[]> {
        return Promise.resolve(this.fullSchedule);
    }
}
