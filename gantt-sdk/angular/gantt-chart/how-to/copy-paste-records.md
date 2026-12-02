---
layout: post
title: Task Copy and Paste Records in Angular Gantt Chart | Syncfusion
description: Learn how to task copy and paste records in Syncfusion Angular Gantt Chart with context menus and addRecord method to duplicate tasks and hierarchies efficiently.
keywords: angular gantt copy paste, addrecord, context menu, task duplication, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/how-to/copy-paste-records
platform: gantt-sdk
control: Copy Paste Records - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Task Copy and Paste Operations for Records in Angular Gantt Chart

The task copy and paste functionality in the [Angular Gantt Chart](https://www.syncfusion.com/angular-components/angular-gantt-chart) component enables efficient task duplication, allowing you to replicate tasks or entire task hierarchies using the [addRecord](https://ej2.syncfusion.com/angular/documentation/api/gantt#addrecord) method and a custom context menu configured via [contextMenuItems](https://ej2.syncfusion.com/angular/documentation/api/gantt#contextmenuitems). For example, right-clicking a parent task to copy and paste it with its child tasks at a specified position streamlines project management workflows. Inject `EditService` and enable `editSettings.allowAdding` to support adding copied records. Define valid [taskFields](https://ej2.syncfusion.com/angular/documentation/api/gantt#taskfields) mappings (e.g., id, name, startDate) to ensure task data is correctly replicated, including hierarchical structures with child tasks. Use the [contextMenuClick](https://ej2.syncfusion.com/angular/documentation/api/gantt#contextmenuclick) event to handle custom copy-paste actions, specifying the paste position (e.g., child, above, below) via `addRecord` parameters. This feature integrates with dependencies, critical path, and virtual scrolling, ensuring duplicated tasks align with the project structure for seamless schedule management.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/how-to/copypaste-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/how-to/copypaste-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/how-to/copypaste-cs1" %}

## See also

- [How to configure context menu?](https://ej2.syncfusion.com/angular/documentation/gantt/context-menu)
- [How to manage task dependencies?](https://ej2.syncfusion.com/angular/documentation/gantt/taskdependency)
- [How to configure critical path?](https://ej2.syncfusion.com/angular/documentation/gantt/critical-path)
