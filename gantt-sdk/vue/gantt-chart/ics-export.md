---
layout: post
title: ICS Export in Vue Gantt Chart | Syncfusion
description: Learn how to export Vue Gantt Chart tasks to an iCalendar (ICS) file and configure the file name, task types, and timezone.
keywords: Vue Gantt ICS export, iCalendar export, gantt calendar export, summary tasks, unscheduled tasks, milestones
canonical: https://help.syncfusion.com/gantt-sdk/vue/gantt-chart/ics-export
platform: gantt-sdk
control: ICS Export - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# ICS Export in Vue Gantt Chart

The Gantt Chart supports exporting task schedule information to an iCalendar (`.ics`) file using the [icsExport](https://ej2.syncfusion.com/vue/documentation/api/gantt#icsexport) method. The exported file can be imported into applications that support the iCalendar standard, such as Microsoft Outlook, Google Calendar, and Apple Calendar.

To enable ICS export, provide the `IcsExport` module, add it to the [toolbar](https://ej2.syncfusion.com/vue/documentation/api/gantt#toolbar), and invoke `icsExport` in the [toolbarClick](https://ej2.syncfusion.com/vue/documentation/api/gantt#toolbarclick) event. Export options customize the file name, task types included in the export, and the time zone used when serializing task dates.

The following Options API example demonstrates the component setup and toolbar handler:

```html
<template>
  <ejs-gantt id="Gantt" ref="gantt" :dataSource="data" :taskFields="taskFields"
    :toolbar="toolbar" :allowIcsExport="true" :allowUnscheduledTasks="true"
    :toolbarClick="toolbarClick"></ejs-gantt>
</template>
<script>
import { GanttComponent, Toolbar, IcsExport } from '@syncfusion/ej2-vue-gantt';

const GanttData = [
  { TaskID: 1, TaskName: 'Planning', StartDate: new Date('2026-03-01'), Duration: 5 },
  { TaskID: 2, TaskName: 'Requirements', StartDate: new Date('2026-03-01'), Duration: 3, ParentID: 1 },
  { TaskID: 3, TaskName: 'Review milestone', StartDate: new Date('2026-03-08'), Duration: 0, IsMilestone: true, ParentID: 1 },
  { TaskID: 4, TaskName: 'Unscheduled task', ParentID: 1 }
];

export default {
  components: { 'ejs-gantt': GanttComponent },
  data() {
    return {
      data: GanttData,
      toolbar: ['IcsExport'],
      taskFields: { id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', parentID: 'ParentID', milestone: 'IsMilestone' },
      toolbarClick: (args) => {
        if (args.item.id === 'Gantt_icsexport') {
          this.$refs.gantt.ej2Instances.icsExport({ fileName: 'project-calendar', timezone: 'UTC' });
        }
      }
    };
  },
  provide: { gantt: [Toolbar, IcsExport] }
};
</script>
```

## ICS export settings

| Property | Type | Description |
| --- | --- | --- |
| `fileName` | `string` | Specifies the name of the exported iCalendar file. |
| `includeSummaryTasks` | `boolean` | Specifies whether summary tasks are included in the exported calendar. |
| `includeMilestones` | `boolean` | Specifies whether milestone tasks are included in the exported calendar. |
| `includeUnscheduledTasks` | `boolean` | Specifies whether unscheduled tasks are included in the exported calendar. |
| `timezone` | `string` | Specifies the source time zone used when serializing task dates during export. |

## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included. Set `includeSummaryTasks` to `true` to include them:

```js
this.$refs.gantt.ej2Instances.icsExport({ includeSummaryTasks: true });
```

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks. By default, milestone tasks are not included. Set `includeMilestones` to `true` to include them:

```js
this.$refs.gantt.ej2Instances.icsExport({ includeMilestones: true });
```

## Include unscheduled tasks

Unscheduled tasks do not contain complete scheduling information, such as a start date, end date, or duration. By default, they are not included. Set `includeUnscheduledTasks` to `true` to include them:

```js
this.$refs.gantt.ej2Instances.icsExport({ includeUnscheduledTasks: true });
```

> Screenshot placeholder: Add a Vue Gantt Chart screenshot showing the ICS Export toolbar item and export result when available.
