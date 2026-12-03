import { Gantt, Edit, Selection, DayMarkers } from '@syncfusion/ej2-gantt';
import { Switch } from '@syncfusion/ej2-buttons';
import { GanttData } from './datasource.ts';

Gantt.Inject(Edit, Selection, DayMarkers);

let gantt: Gantt = new Gantt({
    dataSource: GanttData,
    height: '450px',
    projectStartDate: new Date('04/01/2026'),
    projectEndDate: new Date('04/30/2026'),
    highlightProjectNonWorkingTime: true,
    highlightTaskNonWorkingTime: true,
    taskFields: {
        id: 'TaskId',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        calendarId: 'CalendarId',
        child: 'subtasks'
    },
    labelSettings: {
        leftLabel: 'TaskName'
    },
    calendarSettings: {
        projectCalendar: {
            workingTime: [
                { from: 9, to: 17 }
            ],
            holidays: [
                {
                    from: new Date('04/14/2026'),
                    to: new Date('04/14/2026'),
                    label: 'Project Holiday'
                }
            ]
        },
        taskCalendars: [
            {
                calendarId: 'day-shift',
                workingTime: [
                    { from: 9, to: 17 }
                ],
                holidays: [
                    {
                        from: new Date('04/04/2026'),
                        to: new Date('04/05/2026'),
                        label: 'Weekend Shutdown'
                    },
                    {
                        from: new Date('04/18/2026'),
                        to: new Date('04/18/2026'),
                        label: 'Training Day'
                    }
                ],
                exceptions: [
                    {
                        from: new Date('04/09/2026'),
                        to: new Date('04/09/2026'),
                        label: 'Team Meeting Day'
                    },
                    {
                        from: new Date('04/20/2026'),
                        to: new Date('04/20/2026'),
                        label: 'Special Work Day'
                    }
                ]
            },
            {
                calendarId: 'night-shift',
                workingTime: [
                    { from: 17, to: 9 }
                ],
                holidays: [
                    {
                        from: new Date('04/12/2026'),
                        to: new Date('04/12/2026'),
                        label: 'Maintenance Break'
                    },
                    {
                        from: new Date('04/25/2026'),
                        to: new Date('04/25/2026'),
                        label: 'System Upgrade'
                    }
                ],
                exceptions: [
                    {
                        from: new Date('04/10/2026'),
                        to: new Date('04/10/2026'),
                        label: 'Extended Support Window',
                        exceptionWorkingTime: [
                            { from: 18, to: 8 }
                        ]
                    },
                    {
                        from: new Date('04/24/2026'),
                        to: new Date('04/24/2026'),
                        label: 'Critical Deployment',
                        exceptionWorkingTime: [
                            { from: 17, to: 9 }
                        ]
                    }
                ]
            }
        ]
    }
});

gantt.appendTo('#Gantt');

let projectSwitch: Switch = new Switch({
    checked: true,
    change: (args: { checked: boolean }) => {
        gantt.highlightProjectNonWorkingTime = args.checked;
    }
});
projectSwitch.appendTo('#projectSwitch');

let taskSwitch: Switch = new Switch({
    checked: true,
    change: (args: { checked: boolean }) => {
        gantt.highlightTaskNonWorkingTime = args.checked;
    }
});
taskSwitch.appendTo('#taskSwitch');
