<template>
    <div>
        <ejs-gantt id="Gantt" :dataSource="data" :taskFields="taskFields" :columns="columns" height="450px"
            :allowSorting="true" :allowFiltering="true" :allowResizing="true" :allowReordering="true"
            :toolbar="toolbar" :editSettings="editSettings"></ejs-gantt>
    </div>
</template>
<script>
import { GanttComponent } from '@syncfusion/ej2-vue-gantt';
import { data } from './data-source.js';

export default {
    name: 'App',
    components: { 'ejs-gantt': GanttComponent },
    data() {
        return {
            data,
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                duration: 'Duration',
                progress: 'Progress'
            },
            allowSorting: true,
            allowFiltering: true,
            allowResizing: true,
            allowReordering: true,
            toolbar: ['Edit', 'Update', 'Cancel'],
            editSettings: { allowEditing: true, mode: 'Auto' },
            columns: [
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
            ]
        };
    }
};
</script>
