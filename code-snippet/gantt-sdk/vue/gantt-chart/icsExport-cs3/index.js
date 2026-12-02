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
                <label for="switch" style="margin-right: 10px; font-weight: bold;">Include milestones</label>
                <ejs-switch id="switch" :checked="includeMilestones" :change="onSwitchChange"></ejs-switch>
            </div>
            <ejs-gantt ref="gantt" id="Gantt" :dataSource="data" :taskFields="taskFields" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate" :height="height" :allowIcsExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick"></ejs-gantt>
        </div>
    `,
    data: function () {
        return {
            includeMilestones: true,
            data: GanttData,
            projectStartDate: new Date('2026-04-05'),
            projectEndDate: new Date('2026-04-30'),
            height: '450px',
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                duration: 'Duration',
                milestone: 'IsMilestone',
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
            this.includeMilestones = args.checked;
        },
        toolbarClick: function (args) {
            if (args.item.id === 'Gantt_icsexport') {
                this.$refs.gantt.ej2Instances.icsExport({ includeMilestones: this.includeMilestones });
            }
        }
    }
});
