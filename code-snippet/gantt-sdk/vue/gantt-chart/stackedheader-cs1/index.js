import Vue from 'vue';
import { GanttPlugin } from '@syncfusion/ej2-vue-gantt';
import { data } from './data-source.js';

Vue.use(GanttPlugin);

new Vue({
    el: '#app',
    template: '<ejs-gantt id="Gantt" :dataSource="data" :taskFields="taskFields" :columns="columns" height="450px"></ejs-gantt>',
    data: {
        data,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress'
        },
        columns: [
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
        ]
    }
});
