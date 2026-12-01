---
layout: post
title: Baseline in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to use the Baseline feature in Syncfusion ASP.NET Core Gantt Chart to compare planned schedules with actual task execution timelines.
keywords: asp.net core gantt baseline, planned schedule, actual timeline, project comparison, schedule deviations, syncfusion gantt chart
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/baseline
platform: gantt-sdk
control: Baseline - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK/overview
---

# Baseline for Schedule Comparison in ASP.NET Core Gantt Chart

The baseline feature in the Gantt Chart control enables comparison between original planned schedules and actual task execution timelines. This visualization provides clear insights into schedule deviations, helping assess project performance and identify areas requiring attention. Baseline functionality displays both the original planned timeline and current progress side-by-side for comprehensive project tracking.

Before implementing baseline functionality, ensure the data source includes baseline date fields and configure the [taskFields](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_TaskFields) object with appropriate field mappings. The baseline feature requires proper field mapping to display planned versus actual timelines effectively.

**Baseline fields**:

- [baselineStartDate](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTaskFields.html#Syncfusion_EJ2_Gantt_GanttTaskFields_BaselineStartDate): Represents the originally planned start date of a task. This value is used to compare against the actual start date to identify schedule deviations.
- [baselineEndDate](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTaskFields.html#Syncfusion_EJ2_Gantt_GanttTaskFields_BaselineEndDate): Represents the originally planned end date of a task. It is used to compare against the actual end date.
- [baselineDuration](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTaskFields.html#Syncfusion_EJ2_Gantt_GanttTaskFields_BaselineDuration): Represents the total planned duration of the task. This value is critical for baseline visualization. To represent a baseline milestone, this property must be explicitly set to `0`. Setting `baselineStartDate` and `baselineEndDate` to the same value without setting `baselineDuration` to `0` will result in a one-day baseline task, not a milestone.

## Implement baseline

To enable baseline, configure the Gantt control by setting [renderBaseline](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_RenderBaseline) to `true`, mapping `baselineStartDate`, `baselineEndDate`, and optionally `baselineDuration` in `taskFields`. To customize appearance set the [baselineColor](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_BaselineColor) property or the `e-baseline-bar` CSS class for advanced styling.

```csharp
List<GanttDataSource> data = new List<GanttDataSource>
{
    ...

    new GanttDataSource
    {
        TaskID = 7,
        TaskName = "List materials",
        StartDate = new DateTime(2019, 4, 4),
        Duration = 3,
        Progress = 50,
        ParentID = 5,
        BaselineStartDate = new DateTime(2019, 4, 2),
        BaselineEndDate = new DateTime(2019, 4, 4),
        BaselineDuration = 2 // Regular baseline
    },
    new GanttDataSource
    {
        TaskID = 8,
        TaskName = "Estimation approval",
        StartDate = new DateTime(2019, 4, 4),
        BaselineStartDate = new DateTime(2019, 04, 02),
        BaselineEndDate = new DateTime(2019, 04, 02),
        Duration = 0,
        Progress = 50,
        ParentID = 5,
        BaselineDuration = 0 // Milestone baseline
    }
};
```

```cs
// Here you can customize baseline color.
<ejs-gantt id='Gantt' dataSource="ViewBag.dataSource" height="450px" renderBaseline="true" baselineColor="red" projectStartDate="03/31/2019" projectEndDate="05/31/2019">
...
</ejs-gantt>
```

```css
.e-gantt .e-gantt-chart .e-baseline-bar {
  height: 4px;
  border-radius: 2px;
  opacity: 0.9;
  background-color: #4caf50;
}
```

The following example demonstrates complete baseline configuration with proper field mapping:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baseline/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="baseline.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baseline/razor %}
{% endhighlight %}
{% highlight c# tabtitle="baseline.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baseline/baseline.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baseline" %}

> For a comprehensive demonstration of baseline functionality, explore the [interactive sample](https://ej2.syncfusion.com/aspnetcore/Gantt/Baseline#/tailwind3).

The following screenshot shows the baseline in Gantt control.

![Baseline in Gantt Component](./images/baseline.png)

## Customize baseline using event

You can customize the baseline bar in the Gantt chart using the [queryTaskbarInfo](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_QueryTaskbarInfo) event.

```js
function queryTaskbarInfo(args) {
  var element = args.rowElement.querySelector(".e-baseline-bar");
  if (element) {
    element.style.background = "linear-gradient(red, yellow)";
  }
}
```

## Customize baseline templates

The `baselineTemplate` property allows customization of baseline rendering by replacing the default baseline UI with a custom HTML structure. This enables advanced scenarios such as rendering additional baseline elements, visual indicators, or multiple baselines using task-specific data.

Set the `baselineTemplate` property with a template string or function. The template receives the task data object, which can be used to dynamically generate baseline elements.

### Multiple baseline rendering using template

By default, the Gantt component supports a single baseline per task. However, using the `baselineTemplate`, you can extend this behavior to render multiple baselines by maintaining additional baseline data within a custom field in your data source.

This enables rich visualization scenarios such as:

- Comparing original vs revised schedules.
- Visualizing multiple planning phases.
- Highlighting deviations across timeline checkpoints.

The following example demonstrates how to render multiple baselines using `baselineTemplate`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baselineTemplate/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="baselineTemplate.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baselineTemplate/razor %}
{% endhighlight %}
{% highlight c# tabtitle="baselineTemplate.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baselineTemplate/baselineTemplate.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/baselineTemplate" %}

![Baseline Template](./images/multiple-baseline-template.png)

## Implement multiple baselines

The Gantt Chart supports multiple baselines, enabling comparison of multiple planned schedules for the same task. Multiple baselines can be used to preserve project plans at different stages and compare them with the current task timeline. This capability helps track schedule revisions, analyze project progress across planning iterations, and evaluate deviations between planned and actual schedules.

In addition to the primary baseline, up to five additional baselines can be maintained for each task. Each baseline stores its own planned start date, planned end date, and planned duration values, allowing multiple schedule versions to be visualized and compared simultaneously.

To configure multiple baselines, map the corresponding baseline fields in the `taskFields` property. The primary baseline uses the `baselineStartDate`, `baselineEndDate`, and `baselineDuration` mappings. Additional baselines use the `baselineStartDate1` through `baselineStartDate5`, `baselineEndDate1` through `baselineEndDate5`, and `baselineDuration1` through `baselineDuration5` mappings. These field mappings enable multiple schedule versions to be stored and maintained independently for each task.

The following example demonstrates how to configure the primary baseline along with two additional baselines.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/multipleBaseline/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="multipleBaseline.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/multipleBaseline/razor %}
{% endhighlight %}
{% highlight c# tabtitle="multipleBaseline.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/multipleBaseline/multipleBaseline.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/multipleBaseline" %}

### Manage baselines using set baseline

The `setBaseline` method captures the current task schedule and stores it in the specified baseline. For each task, the current start date, end date, and duration values are synchronized with the corresponding baseline fields, preserving the current schedule for future comparison. This method is useful for preserving project plans before schedule revisions, scope changes, project planning updates, or other schedule adjustments.

The `baselineIndex` parameter accepts values from `0` to `5`. Index `0` represents the primary baseline, while indexes `1` through `5` represent the additional baselines. When a baseline is updated, the corresponding baseline start date, end date, and duration fields are automatically synchronized with the current task schedule. This enables multiple schedule plans to be preserved and compared throughout the project lifecycle.

The following example demonstrates how to capture the current schedule in the selected baseline.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/setBaseline/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="setBaseline.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/setBaseline/razor %}
{% endhighlight %}
{% highlight c# tabtitle="setBaseline.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/setBaseline/setBaseline.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/setBaseline" %}

### Show or clear baselines

The `showBaseline` method controls the visibility of a specified baseline in the Gantt Chart. The baseline identifier accepts values from `baseline0` to `baseline5`, where baseline0 represents the primary baseline and baseline1 through baseline5 represent additional baselines.

The `clearBaseline` method removes the baseline data associated with a specified baseline while preserving the remaining baselines.

Together, these methods help manage baseline visibility and baseline data independently for schedule comparison and analysis.

The following example demonstrates how to manage baseline visibility and remove baseline data using the `showBaseline` and `clearBaseline` methods.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/showClearBaseline/tagHelper %}
{% endhighlight %}
{% highlight razor tabtitle="showClearBaseline.cshtml" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/showClearBaseline/razor %}
{% endhighlight %}
{% highlight c# tabtitle="showClearBaseline.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/showClearBaseline/showClearBaseline.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/baseline/showClearBaseline" %}
