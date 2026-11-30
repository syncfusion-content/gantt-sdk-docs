<template>
     <div>
        <ejs-gantt ref='gantt' id="CustomAggregateColumn" :dataSource="data" :treeColumnIndex="1" :taskFields="taskFields" :aggregates="aggregates" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering='true' :allowSorting='true' :allowPdfExport='true' :height="height" :columns = "columns" :splitterSettings = "splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script>

import { GanttComponent, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { customAggregateData } from './data-source.js';

export default {
name: "App",
components: {
"ejs-gantt":GanttComponent
},
  data: function() {
      return{
        data:aggregateData,
        height:'640px',
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor'
        },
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
        toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
        toolbarClick: (args) => {
                if (args.item.id === 'CustomAggregateColumn_pdfexport') {
                    ganttChart.pdfExport();
                }
            },
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 240 },
            { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
            { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ],
        splitterSettings: {
            position: "40%"
        },
        labelSettings: {
            taskLabel: 'Progress',
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('12/30/2025'),
        projectEndDate: new Date('05/30/2026')
    },
    methods: {
        budgetUtilizationAggregate: function() {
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
    }
  provide: {
      gantt: [Aggregate, Edit, Toolbar, PdfExport, Sort, Filter]
  }
};
</script>