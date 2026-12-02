var ganttChart = new ej.gantt.Gantt({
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
        calendarId: 'CalendarId'
    },
    labelSettings: {
        leftLabel: 'TaskName'
    },
    calendarSettings: {
        projectCalendar: {
            workingTime: [
                { from: 9, to: 17 }
            ]
        },
        taskCalendars: [
            {
                calendarId: 'day-shift',
                workingTime: [
                    { from: 9, to: 17 }
                ],
                holidays: [],
                exceptions: [
                    { from: new Date('04/09/2026'), to: new Date('04/09/2026'), label: 'Team Meeting Day' }
                ]
            },
            {
                calendarId: 'night-shift',
                workingTime: [
                    { from: 17, to: 9 }
                ],
                holidays: [],
                exceptions: [
                    { from: new Date('04/10/2026'), to: new Date('04/10/2026'), label: 'Maintenance Window', exceptionWorkingTime: [{ from: 18, to: 8 }] }
                ]
            }
        ]
    }
});

ganttChart.appendTo('#Gantt');

var projectSwitch = new ej.buttons.Switch({
    checked: true,
    change: function (args) {
        ganttChart.highlightProjectNonWorkingTime = args.checked;
    }
});
projectSwitch.appendTo('#projectSwitch');

var taskSwitch = new ej.buttons.Switch({
    checked: true,
    change: function (args) {
        ganttChart.highlightTaskNonWorkingTime = args.checked;
    }
});
taskSwitch.appendTo('#taskSwitch');
