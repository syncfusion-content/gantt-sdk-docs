---
layout: post
title: ICS Export in ASP.NET MVC Gantt Chart | Syncfusion
description: Learn how to export ASP.NET MVC Gantt Chart tasks to an iCalendar (ICS) file and configure the file name, task types, and timezone.
keywords: ASP.NET MVC Gantt ICS export, iCalendar export, gantt calendar export, summary tasks, unscheduled tasks, milestones
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-mvc/gantt-chart/ics-export
platform: gantt-sdk
control: ICS Export - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# ICS Export in ASP.NET MVC Gantt Chart

The Gantt Chart supports exporting task schedule information to an iCalendar (`.ics`) file using the [icsExport](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Gantt.Gantt.html) method. The exported file can be imported into applications that support the iCalendar standard, such as Microsoft Outlook, Google Calendar, and Apple Calendar.

To enable ICS export, add `IcsExport` to the [Toolbar](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_Toolbar), set `AllowIcsExport` to `true`, and invoke the `icsExport` method in the client-side [toolbarClick](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Gantt.Gantt.html) event. Export options allow customization of the generated file name, selection of task types to include in the export, and configuration of the time zone used when serializing task dates.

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
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/default/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="default.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/default/razor %}
{% endhighlight %}
{% highlight c# tabtitle="default.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/default/default.cs %}
{% endhighlight %}
{% endtabs %}


## Include summary tasks

Summary tasks represent parent tasks that aggregate the schedule information of their child tasks. By default, summary tasks are not included in the exported calendar.

Set the `includeSummaryTasks` property to `true` to include summary tasks in the generated iCalendar file.

The following example demonstrates exporting summary tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeSummaryTasks/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="includeSummaryTasks.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeSummaryTasks/razor %}
{% endhighlight %}
{% highlight c# tabtitle="includeSummaryTasks.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeSummaryTasks/includeSummaryTasks.cs %}
{% endhighlight %}
{% endtabs %}


## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks in the Gantt Chart. By default, milestone tasks are not included in the exported calendar.

Set the `includeMilestones` property to `true` to include milestone tasks in the generated iCalendar file.

The following example demonstrates exporting milestone tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeMilestones/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="includeMilestones.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeMilestones/razor %}
{% endhighlight %}
{% highlight c# tabtitle="includeMilestones.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeMilestones/includeMilestones.cs %}
{% endhighlight %}
{% endtabs %}


## Include unscheduled tasks

Unscheduled tasks are tasks that do not contain complete scheduling information, such as a start date, end date, or duration. By default, unscheduled tasks are not included in the exported calendar.

Set the `includeUnscheduledTasks` property to `true` to include unscheduled tasks in the generated iCalendar file.

The following example demonstrates exporting unscheduled tasks:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeUnscheduledTasks/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="includeUnscheduledTasks.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeUnscheduledTasks/razor %}
{% endhighlight %}
{% highlight c# tabtitle="includeUnscheduledTasks.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/icsExport/includeUnscheduledTasks/includeUnscheduledTasks.cs %}
{% endhighlight %}
{% endtabs %}
