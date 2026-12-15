---
layout: post
title: ICS Export in Vue Gantt Chart | Syncfusion
description: Learn how to export Vue Gantt Chart tasks to an iCalendar (ICS) file and configure the exported file name, task types, and timezone.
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

To enable ICS export, inject the `IcsExport` module, add `IcsExport` to the [toolbar](https://ej2.syncfusion.com/vue/documentation/api/gantt#toolbar), and invoke the `icsExport` method in the [toolbarClick](https://ej2.syncfusion.com/vue/documentation/api/gantt#toolbarclick) event. Export options allow customization of the generated file name, selection of task types to include in the export, and configuration of the time zone used when serializing task dates.

## ICS export settings

The following properties are available to customize the exported iCalendar file:

| Property | Type | Description |
| --- | --- | --- |
| `fileName` | `string` | Specifies the name of the exported iCalendar file. |
| `includeSummaryTasks` | `boolean` | Specifies whether summary tasks are included in the exported calendar. |
| `includeMilestones` | `boolean` | Specifies whether milestone tasks are included in the exported calendar. |
| `includeUnscheduledTasks` | `boolean` | Specifies whether unscheduled tasks are included in the exported calendar. |
| `timezone` | `string` | Specifies the source time zone used when serializing task dates during export. |

The following example demonstrates how to add an ICS export command to the toolbar and export Gantt task data using the default export settings.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="data-source.js" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs1/data-source.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs1" %}

## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included in the exported calendar.

Set the `includeSummaryTasks` property to `true` to include summary tasks in the generated iCalendar file.

The following example demonstrates exporting summary tasks:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs2/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="data-source.js" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs2/data-source.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs2" %}

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks in the Gantt Chart. By default, milestone tasks are not included in the exported calendar.

Set the `includeMilestones` property to `true` to include milestone tasks in the generated iCalendar file.

The following example demonstrates exporting milestone tasks:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs3/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="data-source.js" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs3/data-source.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs3" %}

## Include unscheduled tasks

Unscheduled tasks are tasks that do not contain complete scheduling information, such as a start date, end date, or duration. By default, unscheduled tasks are not included in the exported calendar.

Set the `includeUnscheduledTasks` property to `true` to include unscheduled tasks in the generated iCalendar file.

The following example demonstrates exporting unscheduled tasks:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs4/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="data-source.js" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs4/data-source.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/icsExport-cs4" %}
