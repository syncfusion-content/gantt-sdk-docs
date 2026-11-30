<template>
     <div>
        <ejs-gantt ref='gantt' id="AggregateColumn" :dataSource="data" :treeColumnIndex="1" :taskFields="taskFields" :aggregates="aggregates" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering='true' :allowSorting='true' :allowPdfExport='true' :height="height" :columns = "columns" :splitterSettings = "splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script>

import { GanttComponent, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { aggregateData } from './data-source.js';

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
        toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
        toolbarClick: (args) => {
                if (args.item.id === 'AggregateColumn_pdfexport') {
                    ganttChart.pdfExport();
                }
            },
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 240 },
            { field: 'Cost', type: 'number', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ],
        splitterSettings: {
            columnIndex: 3
        },
        labelSettings: {
            taskLabel: 'Progress',
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('12/30/2025'),
        projectEndDate: new Date('05/30/2026')
    },
  provide: {
      gantt: [Aggregate, Edit, Toolbar, PdfExport, Sort, Filter]
  }
};
</script>