<template>
     <div>
        <ejs-gantt ref='gantt' id="CustomAggregateColumn" :dataSource="data" :aggregates="aggregates" :treeColumnIndex="1" :taskFields="taskFields" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering='true' :allowSorting='true' :allowPdfExport='true' :height="height" :columns = "columns" :splitterSettings = "splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { GanttComponent as EjsGantt, Aggregate, Edit, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { customAggregateData } from './data-source.js';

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
const aggregates = [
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
];
const toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'];
const toolbarClick = (args) => {
    if (args.item.id === 'CustomAggregateColumn_pdfexport') {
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
    { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
    { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
    { field: 'StartDate' },
    { field: 'Duration' },
    { field: 'Progress' },
    { field: 'Predecessor' }
];
const splitterSettings= {
    position: "40%"
};
const labelSettings= {
    taskLabel: 'Progress',
    rightLabel: 'TaskName'
};
cosnt projectStartDate= new Date('12/30/2025');
const projectEndDate= new Date('05/30/2026');
const budgetUtilizationAggregate = () => {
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
provide('gantt', [Aggregate, Edit, Toolbar, PdfExport, Sort, Filter]);
</script>