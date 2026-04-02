import {ScheduleRepository} from "@/app/repositories/schedule.repository";
import {Schedule} from "@/app/models/schedule";

export class ScheduleService {
    constructor(private repo: ScheduleRepository) {}

    async getSchedule(): Promise<Schedule[]> {
        return this.repo.getSchedule();
    }
}

// Helper types used by the UI



// Generate 30-minute slots for a given schedule, excluding break and non-working days.

