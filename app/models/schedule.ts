export interface Schedule {
    id: number;
    workingDay: boolean;
    day: Day;
    startTime: string;
    endTime: string;
    breakStart: string;
    breakEnd: string;
}

export enum Day {
    SUNDAY,
    MONDAY,
    TUESDAY,
    WEDNESDAY,
    THURSDAY,
    FRIDAY,
    SATURDAY
}
