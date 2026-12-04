import { Gantt, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from '@syncfusion/ej2-gantt';
import { GanttData } from './datasource.ts';

Gantt.Inject(Aggregate, Edit, Toolbar, PdfExport, Sort, Filter);

let gantt: Gantt = new Gantt({
    dataSource: GanttData,
    height: '640px',
    aggregates: [
        // First summary row
        {
            showChildSummary: true,
            columns: [
                {
                    field: 'PlannedBudget',
                    columnName: 'PlannedBudget',
                    type: 'Sum',
                    format: 'C0',
                    footerTemplate: 'Planned: $${Sum}'
                },
                {
                    field: 'ActualCost',
                    columnName: 'ActualCost',
                    type: 'Sum',
                    format: 'C0',
                    footerTemplate: 'Actual: $${Sum}'
                }
            ]
        },
        // Second summary row
        {
            showChildSummary: true,
            columns: [
                {
                    field: 'ActualCost',
                    columnName: 'ActualCost',
                    type: 'Custom',
                    customAggregate: budgetUtilizationAggregate,
                    footerTemplate: 'Utilization: ${Custom}%'
                }
            ]
        }
    ],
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
        if (args.item.id === 'Gantt_pdfexport') {
            ganttChart.pdfExport();
        }
    },
    allowFiltering: true,
    allowSorting: true,
    columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width:240 },
        { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
        { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Progress' },
        { field: 'Predecessor' }
    ],
    treeColumnIndex: 1,
    splitterSettings: {
        position: "40%"
    },
    labelSettings: {
        taskLabel: 'Progress',
        rightLabel: 'TaskName'
    },
    projectStartDate: new Date('12/30/2025'),
    projectEndDate: new Date('05/30/2026')
});

gantt.appendTo('#Gantt');

function budgetUtilizationAggregate(data: any) {
    const records = data.result || data;
    let plannedBudget = 0;
    let actualCost = 0;
    for (let i = 0; i < records.length; i++) {
        if (records[i].isSummaryRow) {
            continue;
        }
        plannedBudget += records[i].PlannedBudget || 0;
        actualCost += records[i].ActualCost || 0;
    }
    return plannedBudget > 0
        ? ((actualCost / plannedBudget) * 100).toFixed(1)
        : '0.0';
}
