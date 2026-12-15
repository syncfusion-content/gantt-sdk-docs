export let GanttData: Object[] = [
    { TaskID: 1, TaskName: 'Project planning' },
    { TaskID: 2, TaskName: 'Implementation', StartDate: new Date('2026-04-05'), Duration: 4, ParentID: 1 },
    { TaskID: 3, TaskName: 'Design review', StartDate: new Date('2026-04-09'), Duration: 0, IsMilestone: true, ParentID: 1 },
    { TaskID: 4, TaskName: 'Planning approval', StartDate: new Date('2026-04-10'), Duration: 0, IsMilestone: true, ParentID: 1 },
    { TaskID: 5, TaskName: 'Project delivery' },
    { TaskID: 6, TaskName: 'System testing', StartDate: new Date('2026-04-09'), Duration: 3, IsMilestone: true, ParentID: 5 },
    { TaskID: 7, TaskName: 'Testing complete', StartDate: new Date('2026-04-11'), Duration: 3, ParentID: 5 },
    { TaskID: 8, TaskName: 'Release approval', StartDate: new Date('2026-04-14'), Duration: 0, IsMilestone: true, ParentID: 5 }
];
