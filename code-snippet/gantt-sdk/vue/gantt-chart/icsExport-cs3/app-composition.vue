<template>
    <div>
        <div style="margin-bottom: 20px; padding-left: 20px;">
            <label for="switch" style="margin-right: 10px; font-weight: bold;">Include milestones</label>
            <ejs-switch id="switch" :checked="includeMilestones" :change="onSwitchChange"></ejs-switch>
        </div>
        <ejs-gantt ref="gantt" id="Gantt" :dataSource="data" :taskFields="taskFields" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate" :height="height" :allowIcsExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick"></ejs-gantt>
    </div>
</template>
<script setup>
import { ref, provide } from "vue";
import { GanttComponent as EjsGantt, Toolbar, IcsExport } from "@syncfusion/ej2-vue-gantt";
import { SwitchComponent as EjsSwitch } from "@syncfusion/ej2-vue-buttons";
import { GanttData } from './data-source.js';

const gantt = ref(null);
const includeMilestones = ref(true);
const data = GanttData;
const projectStartDate = new Date('2026-04-05');
const projectEndDate = new Date('2026-04-30');
const height = '450px';
const taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    milestone: 'IsMilestone',
    parentID: 'ParentID'
};
const toolbar = ['IcsExport'];
const onSwitchChange = (args) => {
    includeMilestones.value = args.checked;
};
const toolbarClick = (args) => {
    if (args.item.id === 'Gantt_icsexport') {
        gantt.value.ej2Instances.icsExport({ includeMilestones: includeMilestones.value });
    }
};

provide('gantt', [Toolbar, IcsExport]);
</script>
