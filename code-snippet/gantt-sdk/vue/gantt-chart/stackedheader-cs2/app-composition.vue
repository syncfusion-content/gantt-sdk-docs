<template>
    <div>
        <EjsGantt id="Gantt" :dataSource="data" :taskFields="taskFields" :columns="columns" height="450px"
            :allowSorting="true" :allowFiltering="true" :allowResizing="true" :allowReordering="true"
            :toolbar="toolbar" :editSettings="editSettings"></EjsGantt>
    </div>
</template>
<script setup>
import { GanttComponent as EjsGantt } from '@syncfusion/ej2-vue-gantt';
import { data } from './data-source.js';
const taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress'
};
const allowSorting = true;
const allowFiltering = true;
const allowResizing = true;
const allowReordering = true;
const toolbar = ['Edit', 'Update', 'Cancel'];
const editSettings = { allowEditing: true, mode: 'Auto' };
const columns = [
    {
        headerText: 'Task Information',
        columns: [
            { field: 'TaskName', headerText: 'Task Name', width: 220, allowEditing: true },
            {
                headerText: 'Progress Details',
                columns: [
                    { field: 'Progress', headerText: 'Progress', width: 120, type: 'number', format: 'N0', allowEditing: true },
                    { field: 'Effort', headerText: 'Effort (hours)', width: 130, type: 'number', format: 'N0', allowSorting: false, allowFiltering: false, allowEditing: false, visible: false }
                ]
            }
        ]
    },
    {
        headerText: 'Schedule',
        columns: [
            {
                headerText: 'Timeline',
                columns: [
                    { field: 'StartDate', headerText: 'Start Date', width: 140, format: 'yMd', allowEditing: true },
                    { field: 'Duration', headerText: 'Duration', width: 110, type: 'number', format: 'N0', allowFiltering: false, allowEditing: false }
                ]
            }
        ]
    },
    { field: 'Budget', headerText: 'Budget', width: 130, type: 'number', format: 'C2', allowEditing: true }
];
</script>
