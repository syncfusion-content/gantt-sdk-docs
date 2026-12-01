---
layout: post
title: ICS Export in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to export ASP.NET Core Gantt Chart tasks to an iCalendar (ICS) file and configure the file name, task types, and timezone.
keywords: ASP.NET Core Gantt ICS export, iCalendar export, gantt calendar export, summary tasks, unscheduled tasks, milestones
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/ics-export
platform: gantt-sdk
control: ICS Export - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# ICS Export in ASP.NET Core Gantt Chart

The Gantt Chart supports exporting task schedule information to an iCalendar (`.ics`) file using the client-side `icsExport` method. The exported file can be imported into applications that support the iCalendar standard, such as Microsoft Outlook, Google Calendar, and Apple Calendar.

Configure the Gantt component with the `IcsExport` toolbar item and `AllowIcsExport`, then invoke `icsExport` from the client-side [toolbarClick](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html) event. Export options customize the file name, task types included in the export, and the time zone used when serializing task dates. See the [ASP.NET Core Gantt API reference](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html) for the platform component API.

The following example demonstrates the Tag Helper configuration and client-side handler:

```cshtml
@{
    List<object> toolbarItems = new List<object> { "IcsExport" };
}
<ejs-gantt id="Gantt" dataSource="ViewBag.dataSource" height="450px"
    allowIcsExport="true" toolbar=toolbarItems toolbarClick="toolbarClick">
    <e-gantt-taskfields id="TaskID" name="TaskName" startDate="StartDate"
        duration="Duration" parentID="ParentID">
    </e-gantt-taskfields>
</ejs-gantt>
<script>
    function toolbarClick(args) {
        if (args.item.id === "Gantt_icsexport") {
            document.getElementById("Gantt").ej2_instances[0]
                .icsExport({ fileName: "project-calendar", timezone: "UTC" });
        }
    }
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
document.getElementById("Gantt").ej2_instances[0].icsExport({ includeSummaryTasks: true });
```

## Include milestones

Milestones represent significant project checkpoints and are displayed as zero-duration tasks. By default, milestone tasks are not included. Set `includeMilestones` to `true` to include them:

```js
document.getElementById("Gantt").ej2_instances[0].icsExport({ includeMilestones: true });
```

## Include unscheduled tasks

Unscheduled tasks do not contain complete scheduling information, such as a start date, end date, or duration. By default, they are not included. Set `includeUnscheduledTasks` to `true` to include them:

```js
document.getElementById("Gantt").ej2_instances[0].icsExport({ includeUnscheduledTasks: true });
```

> Screenshot placeholder: Add an ASP.NET Core Gantt Chart screenshot showing the ICS Export toolbar item and export result when available.
