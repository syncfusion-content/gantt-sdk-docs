import { Gantt, InactiveTask, Edit } from '@syncfusion/ej2-gantt';
import { GanttData } from './datasource.ts';

Gantt.Inject(InactiveTask, Edit);

let gantt: Gantt = new Gantt({
    dataSource: GanttData,
    height: '650px',
    rowHeight: 46,
    taskbarHeight: 25,
    taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentId',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor',
        inactiveState: 'Inactive'
    },
    editSettings: {
        allowEditing: true,
        allowAdding: true,
    },
    columns: [
        { field: 'TaskID', visible: false, width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 250 },
        { field: 'Inactive', headerText: 'Active Task', width: 110 },
        { field: 'StartDate' },
        { field: 'EndDate' },
        { field: 'Duration' },
        { field: 'Predecessor' },
        { field: 'Progress' },
    ],
    treeColumnIndex: 1,
    splitterSettings: {
        columnIndex: 2
    },
    labelSettings: {
        rightLabel: 'TaskName'
    },
    projectStartDate: new Date('03/30/2025'),
    projectEndDate: new Date('05/04/2025')
});

gantt.appendTo('#Gantt');
