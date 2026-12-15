export let GanttData: Object[] = [
    {
        TaskID: 1,
        TaskName: 'Project tracking',
        StartDate: new Date('2026-04-05'),
        EndDate: new Date('2026-04-16')
    },
    {
        TaskID: 2,
        TaskName: 'Requirement gathering',
        StartDate: new Date('2026-04-05'),
        EndDate: new Date('2026-04-09'),
        ParentID: 1
    },
    {
        TaskID: 3,
        TaskName: 'Project kickoff',
        StartDate: new Date('2026-04-08'),
        Duration: 0,
        ParentID: 1,
        Milestone: true
    },
    {
        TaskID: 4,
        TaskName: 'Design review',
        StartDate: new Date('2026-04-09'),
        ParentID: 1
    },
    {
        TaskID: 5,
        TaskName: 'Code inspection',
        EndDate: new Date('2026-04-11'),
        ParentID: 1
    },
    {
        TaskID: 6,
        TaskName: 'Development phase',
        Duration: 4,
        ParentID: 1
    },
    {
        TaskID: 7,
        TaskName: 'Unit testing',
        StartDate: new Date('2026-04-12'),
        EndDate: new Date('2026-04-14'),
        ParentID: 1
    },
    {
        TaskID: 8,
        TaskName: 'Release approval',
        StartDate: new Date('2026-04-15'),
        Duration: 0,
        ParentID: 1,
        Milestone: true
    },
    {
        TaskID: 9,
        TaskName: 'Documentation update',
        Duration: 2,
        ParentID: 1
    }
];
