import { Gantt, Edit, Selection } from '@syncfusion/ej2-gantt';
import {GanttData} from './datasource';

Gantt.Inject(Edit, Selection);

let gantt: Gantt = new Gantt({
    dataSource: GanttData,
    height: '450px',
    projectStartDate: new Date('04/01/2026'),
    projectEndDate: new Date('04/30/2026'),
    workWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    includeWeekend: false,
    highlightProjectNonWorkingTime: true,
    taskFields: {
        id: 'TaskId',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        parentID: 'ParentId'
    },
    labelSettings: {
        leftLabel: 'TaskName'
    },
    calendarSettings: {
        projectCalendar: {
            workingTime: [
                { from: 9, to: 12 },
                { from: 13, to: 17 }
            ],
            exceptions: [
                { from: new Date('04/06/2026'), to: new Date('04/06/2026'), label: 'Extended Working Day', exceptionWorkingTime: [{ from: 8, to: 18 }] }
            ]
        }
    }
});

gantt.appendTo('#Gantt');
