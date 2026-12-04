import Vue from 'vue';
import { GanttPlugin, Toolbar, IcsExport } from '@syncfusion/ej2-vue-gantt';
import { GanttData } from './data-source.js';

Vue.use(GanttPlugin);

new Vue({
    el: '#app',
    template: `
        <div>
            <ejs-gantt ref="gantt" id="Gantt" :dataSource="data" :taskFields="taskFields" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate" :height="height" :allowIcsExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick"></ejs-gantt>
        </div>
    `,
    data: function () {
        return {
            data: GanttData,
            projectStartDate: new Date('2026-04-05'),
            projectEndDate: new Date('2026-04-30'),
            height: '450px',
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                duration: 'Duration',
                parentID: 'ParentID'
            },
            toolbar: ['IcsExport']
        };
    },
    provide: {
        gantt: [Toolbar, IcsExport]
    },
    methods: {
        toolbarClick: function (args) {
            if (args.item.id === 'Gantt_icsexport') {
                this.$refs.gantt.ej2Instances.icsExport();
            }
        }
    }
});
