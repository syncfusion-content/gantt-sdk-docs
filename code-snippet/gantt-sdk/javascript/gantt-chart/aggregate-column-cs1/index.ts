import { Gantt, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from '@syncfusion/ej2-gantt';
import { GanttData } from './datasource.ts';

Gantt.Inject(Aggregate, Edit, Toolbar, PdfExport, Sort, Filter);

let gantt: Gantt = new Gantt({
    dataSource: GanttData,
    height: '640px',
    aggregates: [{
        showChildSummary: true,
        columns: [{
            type: 'Sum',
            field: 'Cost',
            columnName: 'Cost',
            format: 'C0',
            footerTemplate: 'Phase Cost: ${Sum}'
        }]
    }],
    taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentID',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor'
    },
    editSettings: {
        allowAdding: true,
        allowEditing: true,
        allowDeleting: true,
        allowTaskbarEditing: true,
        showDeleteConfirmDialog: true
    },
    allowPdfExport: true,
    toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
    toolbarClick: (args?: ClickEventArgs) => {
        if (args.item.id === 'AggregateColumn_pdfexport') {
            ganttChart.pdfExport();
        }
    },
    allowFiltering: true,
    allowSorting: true,
    columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width:240 },
        { field: 'Cost', type: 'number', width: 170 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Progress' },
        { field: 'Predecessor' }
    ],
    treeColumnIndex: 1,
    splitterSettings: {
        columnIndex: 3
    },
    labelSettings: {
        taskLabel: 'Progress',
        rightLabel: 'TaskName'
    },
    projectStartDate: new Date('12/30/2025'),
    projectEndDate: new Date('05/30/2026')
});

gantt.appendTo('#Gantt');
