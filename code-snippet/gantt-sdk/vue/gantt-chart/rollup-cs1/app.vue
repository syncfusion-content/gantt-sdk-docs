<template>
    <div>
        <ejs-gantt id="GanttContainer" :dataSource="data" :taskFields="taskFields" :height="height"
            :showRollups="showRollups" :editSettings="editSettings"></ejs-gantt>
    </div>
</template>
<script>
import { GanttComponent, Edit } from "@syncfusion/ej2-vue-gantt";
import { GanttData } from './data-source.js';

export default {
    name: "App",
    components: {
        "ejs-gantt": GanttComponent
    },
    data: function() {
        return {
            data: GanttData,
            height: '450px',
            showRollups: true,
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                endDate: 'EndDate',
                duration: 'Duration',
                progress: 'Progress',
                parentID: 'ParentID',
                isRollup: 'IsRollup'
            },
            editSettings: {
                allowEditing: true,
                allowTaskbarEditing: true
            }
        };
    },
    provide: {
        gantt: [Edit]
    }
};
</script>
