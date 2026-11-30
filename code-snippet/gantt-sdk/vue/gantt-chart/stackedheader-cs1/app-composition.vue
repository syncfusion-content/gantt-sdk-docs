<template>
    <div>
        <EjsGantt id="Gantt" :dataSource="data" :taskFields="taskFields" :columns="columns" height="450px"></EjsGantt>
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
const columns = [
    { field: 'TaskID', headerText: 'Task ID', width: 90 },
    {
        headerText: 'Task Information',
        textAlign: 'Center',
        columns: [
            { field: 'TaskName', headerText: 'Task Name', width: 200 },
            { field: 'Progress', headerText: 'Progress', width: 120 }
        ]
    },
    {
        headerText: 'Schedule',
        textAlign: 'Center',
        columns: [
            { field: 'StartDate', headerText: 'Start Date', width: 130 },
            { field: 'Duration', headerText: 'Duration', width: 110 }
        ]
    }
];
</script>
