---
layout: post
title: ICS Export in React Gantt Chart | Syncfusion
description: Learn how to export React Gantt Chart tasks to an iCalendar (ICS) file and configure the file name, task types, and timezone.
keywords: React Gantt ICS export, iCalendar export, gantt calendar export, summary tasks, unscheduled tasks, milestones
canonical: https://help.syncfusion.com/gantt-sdk/react/gantt-chart/ics-export
platform: gantt-sdk
control: ICS Export - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# ICS Export in React Gantt Chart

The Gantt Chart supports exporting task schedule information to an iCalendar (`.ics`) file using the [icsExport](https://ej2.syncfusion.com/react/documentation/api/gantt#icsexport) method. The exported file can be imported into applications that support the iCalendar standard, such as Microsoft Outlook, Google Calendar, and Apple Calendar.

To enable ICS export, inject `IcsExport`, add it to the [toolbar](https://ej2.syncfusion.com/react/documentation/api/gantt#toolbar), and invoke `icsExport` in the [toolbarClick](https://ej2.syncfusion.com/react/documentation/api/gantt#toolbarclick) event. Export options customize the file name, task types included in the export, and the time zone used when serializing task dates.

The following example demonstrates the React component setup and toolbar handler:

{% raw %}
```tsx
import { useRef } from 'react';
import { GanttComponent, Inject, Toolbar, IcsExport } from '@syncfusion/ej2-react-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

const GanttData = [
  { TaskID: 1, TaskName: 'Planning', StartDate: new Date('2026-03-01'), Duration: 5 },
  { TaskID: 2, TaskName: 'Requirements', StartDate: new Date('2026-03-01'), Duration: 3, ParentID: 1 },
  { TaskID: 3, TaskName: 'Review milestone', StartDate: new Date('2026-03-08'), Duration: 0, IsMilestone: true, ParentID: 1 },
  { TaskID: 4, TaskName: 'Unscheduled task', ParentID: 1 }
];

function App() {
  const ganttRef = useRef<GanttComponent | null>(null);
  const toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === 'Gantt_icsexport') {
      ganttRef.current?.icsExport({ fileName: 'project-calendar', timezone: 'UTC' });
    }
  };

  return (
    <GanttComponent id="Gantt" ref={ganttRef} dataSource={GanttData}
      taskFields={{ id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', parentID: 'ParentID', milestone: 'IsMilestone' }}
      toolbar={['IcsExport']} allowIcsExport={true} allowUnscheduledTasks={true} toolbarClick={toolbarClick}>
      <Inject services={[Toolbar, IcsExport]} />
    </GanttComponent>
  );
}
```
{% endraw %}

## ICS export settings

| Property | Type | Description |
| --- | --- | --- |
| `fileName` | `string` | Specifies the name of the exported iCalendar file. |
| `includeSummaryTasks` | `boolean` | Specifies whether summary tasks are included in the exported calendar. |
| `includeMilestones` | `boolean` | Specifies whether milestone tasks are included in the exported calendar. |
| `includeUnscheduledTasks` | `boolean` | Specifies whether unscheduled tasks are included in the exported calendar. |
| `timezone` | `string` | Specifies the source time zone used when serializing task dates during export. |

Use task data containing parent tasks, milestones, and unscheduled tasks to try each inclusion option.

## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included. Set `includeSummaryTasks` to `true` to include them:

```tsx
ganttRef.current?.icsExport({ includeSummaryTasks: true });
```

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks. By default, milestone tasks are not included. Set `includeMilestones` to `true` to include them:

```tsx
ganttRef.current?.icsExport({ includeMilestones: true });
```

## Include unscheduled tasks

Unscheduled tasks do not contain complete scheduling information, such as a start date, end date, or duration. By default, they are not included. Set `includeUnscheduledTasks` to `true` to include them:

```tsx
ganttRef.current?.icsExport({ includeUnscheduledTasks: true });
```

> Screenshot placeholder: Add a React Gantt Chart screenshot showing the ICS Export toolbar item and export result when available.
