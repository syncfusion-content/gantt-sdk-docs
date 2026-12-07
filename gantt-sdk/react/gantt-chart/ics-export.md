---
layout: post
title: ICS Export in React Gantt Chart | Syncfusion
description: Learn how to export React Gantt Chart tasks to an iCalendar (ICS) file and configure the exported file name, task types, and timezone.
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

To enable ICS export, inject `IcsExport`, add it to the [toolbar](https://ej2.syncfusion.com/react/documentation/api/gantt#toolbar) and invoke the `icsExport` method in the [toolbarClick](https://ej2.syncfusion.com/react/documentation/api/gantt#toolbarclick) event. Export options allow customization of the generated file name, selection of task types to include in the export, and configuration of the time zone used when serializing task dates.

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
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs1" %}

## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included in the exported calendar.

Set the `includeSummaryTasks` property to `true` to include summary tasks in the generated iCalendar file.

The following example demonstrates exporting summary tasks:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs2" %}

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks in the Gantt Chart. By default, milestone tasks are not included in the exported calendar.

Set the `includeMilestones` property to `true` to include milestone tasks in the generated iCalendar file.

The following example demonstrates exporting milestone tasks:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs3" %}

## Include unscheduled tasks

Unscheduled tasks are tasks that do not contain complete scheduling information, such as a start date, end date, or duration. By default, unscheduled tasks are not included in the exported calendar.

Set the `includeUnscheduledTasks` property to `true` to include unscheduled tasks in the generated iCalendar file.

The following example demonstrates exporting unscheduled tasks:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/icsExport-cs4" %}
