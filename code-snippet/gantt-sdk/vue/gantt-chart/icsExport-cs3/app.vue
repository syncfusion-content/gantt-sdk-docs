<template>
    <div>
        <div style="margin-bottom: 20px; padding-left: 20px;">
            <label for="switch" style="margin-right: 10px; font-weight: bold;">Include milestones</label>
            <ejs-switch id="switch" :checked="includeMilestones" :change="onSwitchChange"></ejs-switch>
        </div>
        <ejs-gantt ref="gantt" id="Gantt" :dataSource="data" :taskFields="taskFields" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate" :height="height" :allowIcsExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick"></ejs-gantt>
    </div>
</template>
<script>
import { GanttComponent, Toolbar, IcsExport } from "@syncfusion/ej2-vue-gantt";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { GanttData } from './data-source.js';

export default {
    name: "App",
    components: {
        "ejs-gantt": GanttComponent,
        "ejs-switch": SwitchComponent
    },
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
            toolbar: ['IcsExport'],
            toolbarClick: (args) => {
                if (args.item.id === 'Gantt_icsexport') {
                    this.$refs.gantt.ej2Instances.icsExport({ includeMilestones: this.includeMilestones });
                }
            }
        };
    },
    methods: {
        onSwitchChange: function (args) {
            this.includeMilestones = args.checked;
        }
    },
    provide: {
        gantt: [Toolbar, IcsExport]
    }
};
</script>
