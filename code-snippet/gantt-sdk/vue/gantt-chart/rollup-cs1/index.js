import Vue from "vue";
import { GanttPlugin, Edit } from "@syncfusion/ej2-vue-gantt";
import { GanttData } from './data-source.js';

Vue.use(GanttPlugin);
new Vue({
    el: '#app',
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
    template: `<div><ejs-gantt id="GanttContainer" :dataSource="data" :taskFields="taskFields"
        :height="height" :showRollups="showRollups" :editSettings="editSettings"></ejs-gantt></div>`,
    provide: {
        gantt: [Edit]
    }
});
