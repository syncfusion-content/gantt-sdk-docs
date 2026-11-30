<template>
     <div>
        <ejs-gantt ref='gantt' id="AggregateColumn" :dataSource="data" :aggregates="aggregates" :treeColumnIndex="1" :taskFields="taskFields" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering='true' :allowSorting='true' :allowPdfExport='true' :height="height" :columns = "columns" :splitterSettings = "splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { GanttComponent as EjsGantt, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { aggregateData } from './data-source.js';

const gantt = ref(null);
const data = aggregateData;
const height = '640px';
const taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentID',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor'
};
const aggregates = [{
    showChildSummary: true,
    columns: [{
        type: 'Sum',
        field: 'Cost',
        columnName: 'Cost',
        format: 'C0',
        footerTemplate: 'Phase Cost: ${Sum}'
    }]
}];
const toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'];
const toolbarClick = (args) => {
    if (args.item.id === 'GanttContainer_pdfexport') {
        var exportProperties = {
            fileName:"new.pdf"
        };
        var ganttChart = gantt.value.ej2Instances;
        ganttChart.pdfExport(exportProperties);
    }
};
const columns= [
    { field: 'TaskID', width: 80 },
    { field: 'TaskName', headerText: 'Name', width: 240 },
    { field: 'Cost', type: 'number', width: 170 },
    { field: 'StartDate' },
    { field: 'Duration' },
    { field: 'Progress' },
    { field: 'Predecessor' }
];
const splitterSettings= {
    columnIndex: 3
};
const labelSettings= {
    taskLabel: 'Progress',
    rightLabel: 'TaskName'
};
cosnt projectStartDate= new Date('12/30/2025');
const projectEndDate= new Date('05/30/2026');

provide('gantt', [Aggregate, Edit, Toolbar, PdfExport, Sort, Filter]);
</script>