---
layout: post
title: About Syncfusion .NET MAUI Gantt control | Syncfusion
description: Explore the Syncfusion .NET MAUI Gantt control for project scheduling, visualizing tasks, tracking progress, and managing project timelines.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# About Syncfusion .NET MAUI Gantt control

The Syncfusion® .NET MAUI Gantt control (`SfGantt`) visualizes project schedules by combining a hierarchical task grid with a timeline chart. Each task appears as a bar on the timeline, showing its start and end dates, completion progress, and dependencies. It helps teams plan work, track progress, and identify scheduling relationships.

## Business use cases

- **Project planning** - applications that plan work as a hierarchy of phases, tasks, and milestones.
- **Construction and manufacturing schedules** - tools that sequence activities that depend on one another.
- **Product plans** - applications that present release plans and delivery milestones over time.
- **Progress tracking** - systems that show how much of each task, or group of tasks, is complete.

## Key features

- **Data binding** binds a collection of business objects to the [DataSource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource) property and maps their properties to Gantt task fields through `GanttTaskFields`.
- **Hierarchical tasks** organize tasks into parent and child tasks, with expand and collapse support.
- **Task bars with progress** display each task's schedule and completion percentage.
- **Parent (summary) tasks** show the rolled-up schedule of their child tasks.
- **Milestones** mark key events in the schedule.
- **Task dependencies** link tasks through Finish-to-Start (FS), Start-to-Start (SS), Finish-to-Finish (FF), and Start-to-Finish (SF) relationships, with optional lag.
- **Timeline** displays the schedule in view modes such as hour, day, week, month, and year.
- **Selection** supports single or multiple task selection in the grid and chart.
- **Editing** supports changing tasks by dragging and resizing task bars or editing grid cells.
- **Scheduling** calculates task dates automatically or uses manually supplied dates, with support for working hours, work week, weekends, and holidays.
- **Event markers** highlight important dates on the timeline.
- **Appearance customization** applies custom styles to the timeline, task bars, grid lines, and row height while following the application theme.

## Supported platforms

The .NET MAUI Gantt control is supported on the following platforms:

- Android
- iOS
- macOS (Mac Catalyst)
- Windows

## Related controls

- [DataGrid](https://help.syncfusion.com/maui/datagrid/overview) for managing structured task data in tabular format.
- [TreeGrid](https://help.syncfusion.com/maui/treegrid/overview) for displaying hierarchical data.
- [Scheduler](https://help.syncfusion.com/maui/scheduler/overview) for managing timelines and scheduling tasks.
- [Kanban](https://help.syncfusion.com/maui/kanban-board/overview) for visualizing task status across workflow stages.

## See Also

- `Getting Started` shows a step-by-step guide to begin using the Gantt control.
