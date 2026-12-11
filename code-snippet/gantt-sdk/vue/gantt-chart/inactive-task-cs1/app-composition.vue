<template>
    <div>
        <ejs-gantt ref='gantt' id="Inactive" :dataSource="data" :rowHeight="rowHeight" :taskbarHeight:"taskbarHeight"
            :treeColumnIndex="1" :taskFields="taskFields" :height="height" :columns="columns"
            :splitterSettings="splitterSettings" :projectStartDate="projectStartDate"
            :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { GanttComponent as EjsGantt, InactiveTask, Edit } from "@syncfusion/ej2-vue-gantt";
import { inactiveData } from './data-source.js';

const gantt = ref(null);
const data = inactiveData;
const height = '640px';
const taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    parentID: 'ParentId',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    inactiveState: 'Inactive'
};
const rowHeight = 46;
const taskbarHeight = 25;
const columns = [
    { field: 'TaskID', width: 80 },
    { field: 'TaskName', headerText: 'Name', width: 240 },
    { field: 'Inactive', headerText: 'Active Task', width: 110 },
    { field: 'StartDate' },
    { field: 'Duration' },
    { field: 'Progress' },
    { field: 'Predecessor' }
];
const splitterSettings = {
    columnIndex: 2
};
const labelSettings = {
    rightLabel: 'TaskName'
};
cosnt projectStartDate = new Date('03/30/2025');
const projectEndDate = new Date('05/04/2025');

provide('gantt', [InactiveTask, Edit]);
</script>