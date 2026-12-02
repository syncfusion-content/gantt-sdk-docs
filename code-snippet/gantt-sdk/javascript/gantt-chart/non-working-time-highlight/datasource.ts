export let GanttData: Object[] = [
    {
        TaskId: 1,
        TaskName: 'Product Release Program',
        StartDate: new Date('04/02/2026'),
        Duration: 18,
        expanded: true,
        subtasks: [
            {
                TaskId: 2,
                TaskName: 'Requirement Analysis',
                StartDate: new Date('04/02/2026'),
                Duration: 3,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 3,
                TaskName: 'UI Design',
                StartDate: new Date('04/06/2026'),
                Duration: 3,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 4,
                TaskName: 'Frontend Development',
                StartDate: new Date('04/09/2026'),
                Duration: 5,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 5,
                TaskName: 'Backend Development',
                StartDate: new Date('04/09/2026'),
                Duration: 6,
                CalendarId: 'night-shift'
            },
            {
                TaskId: 6,
                TaskName: 'Integration Testing',
                StartDate: new Date('04/16/2026'),
                Duration: 4,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 7,
                TaskName: 'User Acceptance Testing',
                StartDate: new Date('04/21/2026'),
                Duration: 3,
                CalendarId: 'day-shift'
            }
        ]
    },
    {
        TaskId: 8,
        TaskName: 'Infrastructure Operations',
        StartDate: new Date('04/03/2026'),
        Duration: 17,
        expanded: true,
        subtasks: [
            {
                TaskId: 9,
                TaskName: 'Environment Setup',
                StartDate: new Date('04/03/2026'),
                Duration: 2,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 10,
                TaskName: 'Database Migration',
                StartDate: new Date('04/07/2026'),
                Duration: 3,
                CalendarId: 'night-shift'
            },
            {
                TaskId: 11,
                TaskName: 'Server Maintenance',
                StartDate: new Date('04/10/2026'),
                Duration: 4,
                CalendarId: 'night-shift'
            },
            {
                TaskId: 12,
                TaskName: 'Performance Validation',
                StartDate: new Date('04/16/2026'),
                Duration: 3,
                CalendarId: 'day-shift'
            },
            {
                TaskId: 13,
                TaskName: 'Production Monitoring',
                StartDate: new Date('04/22/2026'),
                Duration: 4,
                CalendarId: 'night-shift'
            }
        ]
    }
];
