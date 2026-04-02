import {Schedule} from "@/app/models/schedule";

export interface ScheduleRepository {
    getSchedule(): Promise<Schedule[]>;
    getTodaySchedule(): Promise<Schedule>;
}
