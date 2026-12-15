export let GanttData: Object[] = [
    { TaskID: 1, TaskName: 'Project planning' },
    { TaskID: 2, TaskName: 'Requirements', StartDate: new Date('2026-04-05'), Duration: 3, ParentID: 1 },
    { TaskID: 3, TaskName: 'Design', StartDate: new Date('2026-04-08'), Duration: 4, ParentID: 1 },
    { TaskID: 4, TaskName: 'Design review', StartDate: new Date('2026-04-12'), Duration: 0, IsMilestone: true, ParentID: 1 },
    { TaskID: 5, TaskName: 'Architecture', StartDate: new Date('2026-04-13'), Duration: 2, ParentID: 1 },
    { TaskID: 6, TaskName: 'Project delivery' },
    { TaskID: 7, TaskName: 'Implementation', StartDate: new Date('2026-04-09'), Duration: 3, IsMilestone: true, ParentID: 6 },
    { TaskID: 8, TaskName: 'System testing', StartDate: new Date('2026-04-11'), Duration: 4, ParentID: 6 },
    { TaskID: 9, TaskName: 'Deployment', StartDate: new Date('2026-04-14'), Duration: 2, ParentID: 6 }
];
