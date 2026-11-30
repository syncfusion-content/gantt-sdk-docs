export let GanttData: object[] = [
    { TaskID: 1, TaskName: 'Design', StartDate: new Date('04/01/2024'), EndDate: new Date('04/18/2024') },
    { TaskID: 2, TaskName: 'Create wireframes', ParentID: 1, StartDate: new Date('04/02/2024'), Duration: 4, Progress: 50, IsRollup: true },
    { TaskID: 3, TaskName: 'Review requirements', ParentID: 1, StartDate: new Date('04/08/2024'), Duration: 3, Progress: 25, IsRollup: false },
    { TaskID: 4, TaskName: 'Prepare design assets', ParentID: 1, StartDate: new Date('04/11/2024'), Duration: 5, Progress: 10, IsRollup: true }
];
