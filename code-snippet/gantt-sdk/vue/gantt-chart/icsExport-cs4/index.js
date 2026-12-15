import Vue from 'vue';
import { GanttPlugin, Toolbar, IcsExport } from '@syncfusion/ej2-vue-gantt';
import { SwitchPlugin } from '@syncfusion/ej2-vue-buttons';
import { GanttData } from './data-source.js';

Vue.use(GanttPlugin);
Vue.use(SwitchPlugin);

new Vue({
    el: '#app',
    template: `
        <div>
            <div style="margin-bottom: 20px; padding-left: 20px;">
                <label for="switch" style="margin-right: 10px; font-weight: bold;">Include unscheduled tasks</label>
                <ejs-switch id="switch" :checked="includeUnscheduledTasks" :change="onSwitchChange"></ejs-switch>
            </div>
            <ejs-gantt ref="gantt" id="Gantt" :dataSource="data" :taskFields="taskFields" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate" :height="height" :allowIcsExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick"></ejs-gantt>
        </div>
    `,
    data: function () {
        return {
            includeUnscheduledTasks: true,
            data: GanttData,
            projectStartDate: new Date('2026-04-05'),
            projectEndDate: new Date('2026-04-30'),
            height: '450px',
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                endDate: 'EndDate',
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
        onSwitchChange: function (args) {
            this.includeUnscheduledTasks = args.checked;
        },
        toolbarClick: function (args) {
            if (args.item.id === 'Gantt_icsexport') {
                this.$refs.gantt.ej2Instances.icsExport({ fileName: 'project-schedule.ics', includeUnscheduledTasks: this.includeUnscheduledTasks });
            }
        }
    }
});
