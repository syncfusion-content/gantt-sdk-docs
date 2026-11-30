---
layout: post
title: Aggregate column in Angular Gantt Chart | Syncfusion
description: Learn how to display aggregate values for child tasks in the Syncfusion Angular Gantt Chart to summarize data across task hierarchies.
keywords: angular gantt aggregate column, aggregate column, custom aggregate, aggregate cell, parent task aggregation, summary calculation syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/columns/aggregate-column
platform: gantt-sdk
control: Aggregate Column - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Aggregate columns in Angular Gantt Chart

Aggregate columns enable to summarize task data by calculating values from child task records and displaying the results within the Gantt Chart. They provide a concise view of project metrics such as work, cost, duration, progress, and resource allocation without requiring users to manually analyze individual task records.

Aggregate values can be displayed in summary rows and are automatically calculated based on the configured aggregation type. This helps provide quick insights into project data at both the project and task hierarchy levels.

## Enable aggregate columns

To enable aggregate functionality in the Gantt Chart, inject the `Aggregate` module.
Aggregate columns are configured through the `aggregates` collection, where one or more aggregate columns can be defined to calculate summary values for task data.

### Built-in aggregate types

The Gantt Chart component provides several built-in aggregate types that can be used to summarize child task data.

| Aggregate type | Description |
|---|---|
| `Sum` | Displays the total of the values in the child tasks. |
| `Average` | Displays the average of the values in the child task records. |
| `Min` | Displays the minimum value among the child tasks. |
| `Max` | Displays the maximum value among the child tasks. |
| `Count` | Displays the number of child task records. |
| `Custom` | Displays a value calculated by a `customAggregate` function. See [Custom aggregate](#custom-aggregate). |

To configure an aggregate column, define the aggregate columns in the `aggregates` collection. Each column sets the `field` to aggregate, the `type` of aggregation, and the `displayColumn` and `footerTemplate` used to show the result.

The following example demonstrates how to calculate and display aggregate values for task data.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/aggregate-column-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/aggregate-column-cs1/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/aggregate-column-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/columns/aggregate-column-cs1" %}

### Custom aggregate

In addition to the built-in aggregate types, custom aggregate values can be calculated by setting the aggregate `type` to `Custom` and providing a `customAggregate` function.

The `customAggregate` function receives the child task records associated with a parent task and returns a custom result defined by the application logic. This allows to implement project-specific calculations, such as remaining effort, completion ratios, budget utilization, weighted progress, or other business-specific metrics.

The following example demonstrates how to configure a custom aggregate column using the `customAggregate` function.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/custom-aggregate-column-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/custom-aggregate-column-cs1/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/columns/custom-aggregate-column-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/columns/custom-aggregate-column-cs1" %}

>Note:
By default, `showChildSummary` is set to `true`, which displays aggregate values in both the footer row and the summary rows of parent records. To display aggregate values only in the footer row, set the `showChildSummary` property of the aggregate column to `false`.
