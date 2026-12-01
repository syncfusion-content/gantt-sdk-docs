import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GanttComponent, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter, Selection, DayMarkers, Inject } from '@syncfusion/ej2-react-gantt';
import { ganttData } from './datasource';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

function budgetUtilizationAggregate(data: any): string {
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

function App() {
  let ganttChart: GanttComponent | null = null;
  const aggregates = [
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
  ];
  const taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentID',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor'
  };

  const editSettings = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  const labelSettings = {
    taskLabel: '${Progress}%',
    rightLabel: 'TaskName'
  };
  const splitterSettings = {
    position: "40%"
  };
  const projectStartDate: Date = new Date('12/30/2025');
  const projectEndDate: Date = new Date('05/30/2026');
  const columns = [
    { field: 'TaskID', width: '90' },
    { field: 'TaskName', headerText: 'Task Name', width: '200' },
    { field: 'Cost', width: '170', type: 'number', format: 'C0' },
    { field: 'StartDate', headerText: 'Start Date', width: '150' },
    { field: 'Duration', headerText: 'Duration', width: '150' },
    { field: 'Progress', headerText: 'Progress', width: '150', allowEditing: false }
  ];
  const toolbar = [
    'Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'
  ];
  const toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === 'CustomAggregateColumn_pdfexport') {
      ganttChart.pdfExport();
    }
  }

  return (
    <GanttComponent id='CustomAggregateColumn' height="640px" dataSource={ganttData} taskFields={taskFields} aggregates={aggregates} treeColumnIndex={1} toolbar={toolbar} editSettings={editSettings} columns={columns} toolbarClick={toolbarClick} allowFiltering={true}
    labelSettings={labelSettings} splitterSettings={splitterSettings} allowSelection={true} highlightWeekends={true} projectStartDate={projectStartDate} projectEndDate={projectEndDate} allowSorting={true} allowPdfExport={true} ref={(g) => ganttChart = g}>
      
      <Inject services={[Edit, Aggregate, Toolbar, PdfExport, Sort, Selection, Filter, DayMarkers]} />
    </GanttComponent>
  );
}
ReactDOM.render(<App />, document.getElementById('root'));