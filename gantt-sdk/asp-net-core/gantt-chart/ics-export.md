---
layout: post
title: ICS Export in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to export ASP.NET Core Gantt Chart tasks to an iCalendar (ICS) file and configure the exported file name, task types, and timezone.
keywords: ASP.NET Core Gantt ICS export, iCalendar export, gantt calendar export, summary tasks, unscheduled tasks, milestones
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/ics-export
platform: gantt-sdk
control: ICS Export - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# ICS Export in ASP.NET Core Gantt Chart

The Gantt Chart supports exporting task schedule information to an iCalendar (`.ics`) file using the [icsExport](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html) method. The exported file can be imported into applications that support the iCalendar standard, such as Microsoft Outlook, Google Calendar, and Apple Calendar.

To enable ICS export, add `IcsExport` to the [toolbar](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_Toolbar) and invoke the `icsExport` method in the [toolbarClick](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_ToolbarClick) event. Export options allow customization of the generated file name, selection of task types to include in the export, and configuration of the time zone used when serializing task dates.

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
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs1/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="icsExport.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs1/razor %}
{% endhighlight %}
{% highlight c# tabtitle="icsExport.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs1/icsExport-cs1.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs1" %}

## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included in the exported calendar.

Set the `includeSummaryTasks` property to `true` to include summary tasks in the generated iCalendar file.

The following example demonstrates exporting summary tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs2/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="icsExport.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs2/razor %}
{% endhighlight %}
{% highlight c# tabtitle="icsExport.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs2/icsExport-cs2.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs2" %}

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks in the Gantt Chart. By default, milestone tasks are not included in the exported calendar.

Set the `includeMilestones` property to `true` to include milestone tasks in the generated iCalendar file.

The following example demonstrates exporting milestone tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs3/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="icsExport.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs3/razor %}
{% endhighlight %}
{% highlight c# tabtitle="icsExport.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs3/icsExport-cs3.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs3" %}

## Include unscheduled tasks

Unscheduled tasks are tasks that do not contain complete scheduling information, such as a start date, end date, or duration. By default, unscheduled tasks are not included in the exported calendar.

Set the `includeUnscheduledTasks` property to `true` to include unscheduled tasks in the generated iCalendar file.

The following example demonstrates exporting unscheduled tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs4/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="icsExport.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs4/razor %}
{% endhighlight %}
{% highlight c# tabtitle="icsExport.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs4/icsExport-cs4.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/icsExport/icsExport-cs4" %}
