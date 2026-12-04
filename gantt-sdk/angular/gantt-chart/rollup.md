---
layout: post
title: Rollups Tasks in Angular Gantt Chart | Syncfusion
description: Learn how to configure rollups tasks in the Syncfusion Angular Gantt Chart and understand how rollups appear on parent taskbars.
keywords: angular gantt rollup, rollups tasks, taskFields isRollup, showRollups, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/rollup
platform: gantt-sdk
control: Rollups - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Rollups Tasks in Angular Gantt Chart

Rollups tasks provide a compact way to visualize selected child tasks directly on their parent taskbar. They offer a summarized view of important child task schedules, making it easier to track project progress without expanding the entire task hierarchy. This helps improve schedule visibility while reducing visual clutter in projects with multiple levels of tasks.

## Enable rollups tasks

To render child tasks as rollups, map the data source field that identifies rollups tasks using [taskFields.isRollup](https://ej2.syncfusion.com/angular/documentation/api/gantt/taskFields#isrollup) and enable rollups rendering by setting [showRollups](https://ej2.syncfusion.com/angular/documentation/api/gantt#showrollups) to **true**. Child tasks with the mapped field value set to **true** are displayed as rollups on the parent taskbar, while other child tasks continue to be rendered normally.

The following example demonstrates a self-referencing data source where the `ParentID` field defines the parent-child relationship. Taskbar editing is enabled, allowing schedule changes made to child tasks to be reflected immediately in their corresponding rollups.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/rollup/default-cs1/src/app.component.ts %}
{% endhighlight %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/rollup/default-cs1/src/main.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/rollup/default-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/rollup/default-cs1" %}

## Rollups rendering behavior

When `showRollups` is enabled, eligible child tasks are rendered on the parent taskbar as rollups, providing a summarized view of their schedules. Child tasks with `IsRollup: true` are displayed as rollups, while tasks with `IsRollup: false` continue to appear only in their respective task rows. Any schedule changes made to a rollup-enabled child task, including taskbar editing and drag-and-drop operations, are automatically reflected in the corresponding rollup.

Rollups remain visible on the parent taskbar regardless of whether the parent record is expanded or collapsed, allowing important child task schedules to be viewed without expanding the task hierarchy.

> **Note:** When a parent task is rendered as a MultiTaskbar parent and the parent record is collapsed, rollups are not displayed. Expand the parent record to view the associated child tasks and their rollups.

## See also

- [Taskbar](https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/taskbar)
- [Multi-taskbar](https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/multi-taskbar)
- [Editing tasks](https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/managing-tasks/editing-tasks)
- [Taskbar editing](https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/managing-tasks/task-bar-editing)
- [Data binding](https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/data-binding)
