import { Gantt, Toolbar, IcsExport } from '@syncfusion/ej2-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { Switch, ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { GanttData } from './datasource.ts';

Gantt.Inject(Toolbar, IcsExport);

let includeSummaryTasks: boolean = true;
let gantt: Gantt;
gantt = new Gantt({
    dataSource: GanttData,
    projectStartDate: new Date('2026-04-05'),
    projectEndDate: new Date('2026-04-30'),
    height: '450px',
    taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        parentID: 'ParentID'
    },
    allowIcsExport: true,
    toolbar: ['IcsExport'],
    toolbarClick: (args: ClickEventArgs) => {
        if (args.item.id === 'Gantt_icsexport') {
            gantt.icsExport({ includeSummaryTasks: includeSummaryTasks });
        }
    }
});

gantt.appendTo('#Gantt');

const switchObj: Switch = new Switch({
    checked: true,
    change: (args: ChangeEventArgs) => {
        includeSummaryTasks = args.checked as boolean;
    }
});
switchObj.appendTo('#switch');
