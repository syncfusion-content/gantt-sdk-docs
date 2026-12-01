export const baselineData = [
    { TaskID: 1, TaskName: 'Project initiation', StartDate: new Date('2026-03-15'), Duration: 10, Progress: 70 },
    { TaskID: 2, TaskName: 'Requirements', StartDate: new Date('2026-03-15'), Duration: 3, Progress: 100, ParentID: 1, BaselineStartDate: new Date('2026-03-16'), BaselineEndDate: new Date('2026-03-19'), BaselineDuration: 3 },
    { TaskID: 3, TaskName: 'Design', StartDate: new Date('2026-03-18'), Duration: 4, Progress: 80, ParentID: 1, BaselineStartDate: new Date('2026-03-17'), BaselineEndDate: new Date('2026-03-22'), BaselineDuration: 5 },
    { TaskID: 4, TaskName: 'Design review', StartDate: new Date('2026-03-22'), Duration: 0, Progress: 100, ParentID: 1, BaselineStartDate: new Date('2026-03-21'), BaselineEndDate: new Date('2026-03-21'), BaselineDuration: 0 }
];
