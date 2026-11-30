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

Configure S-Curve rendering by setting the client-side [`sCurveSettings`](https://ej2.syncfusion.com/documentation/api/gantt#scurvesettings) property in the Gantt Chart `load` event. The `load` event runs before the initial render, so the S-Curve is displayed when the chart first appears.

The following properties are available for configuring S-Curve rendering.

| Property | Description |
|-----------|-------------|
| `visible` | Enables or disables S-Curve rendering. |
| `dataSet` | Defines one or more S-Curve datasets for rendering. |
| `dataSet.field` | Specifies the dataset type. Supported values are `Progress` and `Duration`. |
| `dataSet.color` | Specifies the line and marker color of the dataset. |

The following example demonstrates how to display both Progress and Duration S-Curves.

{% tabs %}
{% highlight cshtml tabtitle="Tag Helper" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/scurve-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Index.cshtml.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/scurve-cs1/scurve.cs %}
{% endhighlight %}
{% endtabs %}

## Customizing S-Curve tooltip

Hovering over an S-Curve data point displays information associated with the selected dataset and timeline date.

The S-Curve tooltip supports template customization through the [`tooltipSettings.sCurve`](https://ej2.syncfusion.com/documentation/api/gantt/tooltipSettings#scurve) property. This template provides context-specific information for the selected S-Curve data point, enabling custom display of cumulative progress and duration values.

The tooltip template supports the following fields:

| Field | Description |
|---------|-------------|
| `field` | Dataset type (`Progress` or `Duration`). |
| `name` | Display name of the dataset. |
| `date` | Timeline date associated with the data point. |
| `percentage` | Cumulative percentage calculated for the specified date. |
| `value` | Cumulative duration value. Available only for the Duration dataset. |

The following example demonstrates how to customize the S-Curve tooltip in ASP.NET Core. Set the tooltip template in the Gantt Chart `load` event handler along with the S-Curve datasets:

```javascript
function onGanttLoad() {
    var gantt = document.getElementById('Gantt').ej2_instances[0];
    gantt.sCurveSettings = {
        visible: true,
        dataSet: [
            { field: 'Progress', color: '#4CAF50' },
            { field: 'Duration', color: '#2196F3' }
        ]
    };
    gantt.tooltipSettings.sCurve = '<div>${field}<br/>Date: ${this.getFormatedDate(date)}<br/>Percentage: ${percentage}%</div>';
}
```

## Limitations

- When `loadChildOnDemand` is enabled, S-Curve rendering is not supported because all task records are not available during S-Curve calculation.
