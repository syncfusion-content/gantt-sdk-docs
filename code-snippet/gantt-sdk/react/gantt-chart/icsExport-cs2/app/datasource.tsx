export let GanttData: Object[] = [
    { TaskID: 1, TaskName: 'Project planning' },
    { TaskID: 2, TaskName: 'Requirements', StartDate: new Date('2026-04-05'), Duration: 3, ParentID: 1 },
    { TaskID: 3, TaskName: 'Planning approval', StartDate: new Date('2026-04-08'), Duration: 0, IsMilestone: true, ParentID: 1 },
    { TaskID: 4, TaskName: 'Product development' },
    { TaskID: 5, TaskName: 'Engineering', ParentID: 4 },
    { TaskID: 6, TaskName: 'Design', StartDate: new Date('2026-04-09'), Duration: 3, ParentID: 5 },
    { TaskID: 7, TaskName: 'Implementation', StartDate: new Date('2026-04-12'), Duration: 5, ParentID: 5 },
    { TaskID: 8, TaskName: 'Design approval', StartDate: new Date('2026-04-15'), Duration: 0, IsMilestone: true, ParentID: 5 }
];
