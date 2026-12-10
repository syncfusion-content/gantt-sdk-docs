---
layout: post
title: S-Curve in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to visualize cumulative project progress and duration using S-Curve analysis in the Syncfusion ASP.NET Core Gantt Chart.
keywords: asp.net core gantt s-curve, cumulative progress, cumulative duration, project tracking, earned value analysis, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/s-curve
platform: gantt-sdk
control: S-Curve - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# S-Curve in ASP.NET Core Gantt Chart

The S-Curve feature visualizes cumulative project performance over time directly on the Gantt Chart timeline. It provides a graphical representation of how work progresses throughout a project schedule, helping track performance trends and overall completion throughout the project lifecycle.

S-Curve data is calculated from scheduled child tasks that contain valid start dates and durations. The calculated values are rendered as an overlay on the Gantt Chart timeline.

The Gantt Chart supports the following S-Curve types:

- **Progress** - Displays cumulative earned progress over time.
- **Duration** - Displays cumulative scheduled duration over time.

## Configure S-Curve rendering

Configure S-Curve rendering using the `<e-gantt-scurvesettings>` Tag Helper. Define each dataset using the `<e-gantt-scurvedatas>` and `<e-gantt-scurvedata>` Tag Helpers.

The following properties are available for configuring S-Curve rendering.

| Property | Description |
|-----------|-------------|
| `visible` | Enables or disables S-Curve rendering. |
| `scurveDatas` | Defines one or more S-Curve datasets for rendering. |
| `scurveData.field` | Specifies the dataset type. Supported values are `Progress` and `Duration`. |
| `scurveData.color` | Specifies the line and marker color of the dataset. |

The following example demonstrates how to display both Progress and Duration S-Curves.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/scurve-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Index.cshtml.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/scurve-cs1/scurve.cs %}
{% endhighlight %}
{% endtabs %}

## Customizing S-Curve tooltip

Hovering over an S-Curve data point displays information associated with the selected dataset and timeline date.

The S-Curve tooltip supports template customization through the `tooltipSettings.sCurve` property. The tooltip template can use `field`, `name`, `date`, `percentage`, and `value` fields.

| Field | Description |
|---------|-------------|
| `field` | Dataset type (`Progress` or `Duration`). |
| `name` | Display name of the dataset. |
| `date` | Timeline date associated with the data point. |
| `percentage` | Cumulative percentage calculated for the specified date. |
| `value` | Cumulative duration value. Available only for the Duration dataset. |

The following example demonstrates how to customize the S-Curve tooltip using the same task data as the React example.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
@page
@model CoreSamples.Pages.IndexModel

<ejs-gantt id="Gantt" dataSource="@Model.GanttDataSourceCollection" height="450px">
    <e-gantt-scurvesettings visible="true">
        <e-gantt-scurvedatas>
            <e-gantt-scurvedata field="@Syncfusion.EJ2.Gantt.SCurveField.Progress" color="#4CAF50"></e-gantt-scurvedata>
            <e-gantt-scurvedata field="@Syncfusion.EJ2.Gantt.SCurveField.Duration" color="#2196F3"></e-gantt-scurvedata>
        </e-gantt-scurvedatas>
    </e-gantt-scurvesettings>
    <e-gantt-taskfields id="TaskID" name="TaskName" startDate="StartDate"
        duration="Duration" progress="Progress">
    </e-gantt-taskfields>
    <e-gantt-tooltipsettings showTooltip="true"
        sCurve="<div>${field}<br/>Date: ${this.getFormatedDate(date)}<br/>Percentage: ${percentage}%</div>">
    </e-gantt-tooltipsettings>
</ejs-gantt>
{% endhighlight %}
{% highlight c# tabtitle="Index.cshtml.cs" %}
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace CoreSamples.Pages
{
    public class IndexModel : PageModel
    {
        public List<GanttDataSource> GanttDataSourceCollection { get; set; }

        public void OnGet()
        {
            GanttDataSourceCollection = new List<GanttDataSource>
            {
                new GanttDataSource { TaskID = 1, TaskName = "Project Planning", StartDate = new DateTime(2026, 4, 1), Duration = 5, Progress = 40 },
                new GanttDataSource { TaskID = 2, TaskName = "Requirements Analysis", StartDate = new DateTime(2026, 4, 2), Duration = 4, Progress = 60 },
                new GanttDataSource { TaskID = 3, TaskName = "Solution Design", StartDate = new DateTime(2026, 4, 6), Duration = 6, Progress = 30 },
                new GanttDataSource { TaskID = 4, TaskName = "Software Development", StartDate = new DateTime(2026, 4, 12), Duration = 8, Progress = 20 },
                new GanttDataSource { TaskID = 5, TaskName = "System Testing", StartDate = new DateTime(2026, 4, 20), Duration = 5, Progress = 0 },
                new GanttDataSource { TaskID = 6, TaskName = "Production Release", StartDate = new DateTime(2026, 4, 25), Duration = 2, Progress = 0 }
            };
        }
    }

    public class GanttDataSource
    {
        public int TaskID { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public int Duration { get; set; }
        public int Progress { get; set; }
    }
}
{% endhighlight %}
{% endtabs %}

## Limitations

- When `loadChildOnDemand` is enabled, S-Curve rendering is not supported because all task records are not available during S-Curve calculation.
