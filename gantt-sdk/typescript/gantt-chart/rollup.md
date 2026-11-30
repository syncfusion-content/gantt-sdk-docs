---
layout: post
title: Rollup Tasks in TypeScript Gantt Chart | Syncfusion
description: Learn how to configure rollup tasks in the Syncfusion TypeScript Gantt Chart and understand how rollups appear on parent taskbars.
keywords: typescript gantt rollup, rollup tasks, taskFields isRollup, showRollups, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/rollup
platform: gantt-sdk
control: Rollup - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Rollup Tasks in TypeScript Gantt Chart

Rollup tasks provide a compact way to show selected child tasks on their parent taskbar. Set the `IsRollup` field to identify which child tasks should appear as rollups, and enable the feature globally with [showRollups](https://ej2.syncfusion.com/documentation/api/gantt#showrollups).

## Configure rollup tasks

Map the data source field that identifies rollup tasks by setting [taskFields.isRollup](https://ej2.syncfusion.com/documentation/api/gantt/taskFields#isrollup) to the field name. Set [showRollups](https://ej2.syncfusion.com/documentation/api/gantt#showrollups) to **true** to enable rollup rendering. In the example below, child tasks with `IsRollup: true` appear as rollups on the parent taskbar, while child tasks with `IsRollup: false` are rendered normally.

The sample uses a self-referencing data source, where `ParentID` associates each child task with its parent. Taskbar editing is enabled so you can edit or drag a child task and see its rollup reflect the updated schedule.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/gantt-sdk/typescript/gantt-chart/rollup-cs1/index.ts %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/typescript/gantt-chart/rollup-cs1/datasource.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/typescript/gantt-chart/rollup-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/typescript/gantt-chart/rollup-cs1" %}

## Rollup rendering behavior

- Rollups are rendered on the parent taskbar to provide a compact view of the selected child task schedules.
- A child task with `IsRollup: true` is rendered as a rollup; a child task with `IsRollup: false` is displayed as a regular task.
- Rollups reflect changes to their child task. When a child task is edited or dragged to a new schedule, its rollup updates accordingly.

## Expand or collapse a parent task

Rollups remain visible on the parent taskbar when the parent record is expanded or collapsed. This lets you view the selected child task schedules without keeping the child rows expanded.

When a parent task is a MultiTaskbar parent and is collapsed, its rollups are not rendered. Expand the parent to view its child tasks and rollups.

## Important note

Rollup rendering requires both the `taskFields.isRollup` mapping and `showRollups: true`. Set the mapped field to a Boolean value for each child task. Rollups are not displayed for a collapsed MultiTaskbar parent.

## See also

- [Taskbar](https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/taskbar)
- [Multi-taskbar](https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/multi-taskbar)
- [Editing tasks](https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/managing-tasks/editing-tasks)
- [Taskbar editing](https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/managing-tasks/task-bar-editing)
- [Data binding](https://help.syncfusion.com/gantt-sdk/typescript/gantt-chart/data-binding)
