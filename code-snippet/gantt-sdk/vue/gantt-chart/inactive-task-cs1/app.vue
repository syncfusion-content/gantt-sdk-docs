<template>
     <div>
        <ejs-gantt ref='gantt' id="Inactive" :dataSource="data" :rowHeight="rowHeight" :taskbarHeight:"taskbarHeight" :treeColumnIndex="1" :taskFields="taskFields" :height="height" :columns = "columns" :splitterSettings = "splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
    </div>
</template>
<script>

import { GanttComponent, InactiveTask, Edit } from "@syncfusion/ej2-vue-gantt";
import { inactiveData } from './data-source.js';

export default {
    name: "App",
    components: {
        "ejs-gantt": GanttComponent
    },
    data: function () {
        return {
            data: inactiveData,
            height: '640px',
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                parentID: 'ParentId',
                startDate: 'StartDate',
                endDate: 'EndDate',
                duration: 'Duration',
                progress: 'Progress',
                dependency: 'Predecessor',
                inactiveState: 'Inactive'
            },
            rowHeight: 46,
            taskbarHeight: 25,
            columns: [
                { field: 'TaskID', width: 80 },
                { field: 'TaskName', headerText: 'Name', width: 240 },
                { field: 'Inactive', headerText: 'Active Task', width: 110 },
                { field: 'StartDate' },
                { field: 'Duration' },
                { field: 'Progress' },
                { field: 'Predecessor' }
            ],
            splitterSettings: {
                columnIndex: 2
            },
            labelSettings: {
                rightLabel: 'TaskName'
            },
            projectStartDate: new Date('03/30/2025'),
            projectEndDate: new Date('05/04/2025')
        },
            provide: {
            gantt: [InactiveTask, Edit]
        }
    };
</script>