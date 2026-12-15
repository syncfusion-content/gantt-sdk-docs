---
layout: post
title: Stacked Header in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to group related columns under a common header using stacked headers in Syncfusion ASP.NET Core Gantt Chart.
keywords: asp.net core gantt stacked header, gantt column grouping, gantt stacked columns, syncfusion gantt header customization
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/columns/stacked-header
platform: gantt-sdk
control: Stacked Header - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Stacked Header in ASP.NET Core Gantt Chart

The stacked header feature enables you to group multiple columns under a common parent header. It helps organize related task information into logical sections, making the Gantt TreeGrid easier to read and navigate, especially when displaying a large number of columns. Each stacked header can contain one or more child columns, allowing project data to be presented in a structured and intuitive manner.

## Enabling stacked header

Configure stacked headers using the `<e-gantt-columns>` Tag Helper. Set the parent header on an `<e-gantt-column>` element and define its child columns using `<e-ganttcolumn-stackedcolumns>` with `<e-ganttcolumn-stackedcolumn>` elements.

The following example demonstrates grouping task-related columns under common stacked headers.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="StackedHeader.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs1/StackedHeader.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs1" %}

## Behavior of stacked header columns

The child columns retain their individual configurations and functionality, including sorting, filtering, resizing, reordering, editing, formatting, and visibility settings. Changes to a child column affect only that column and do not impact other columns within the same stacked header group.
Stacked headers can contain multiple levels of nested columns, allowing complex column hierarchies to be created when organizing related task information

The following example demonstrates behavior of stacked header columns.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="StackedHeader.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs2/StackedHeader.cs %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/asp-net-core/gantt-chart/columns/stackedheader-cs2" %}

## Touch interaction

On touch-enabled devices, stacked headers are displayed in the same grouped structure as desktop devices. Users can interact with the child columns through supported touch-based actions such as scrolling, resizing, and column menu operations when enabled.

For a comprehensive demonstration of column grouping and header customization, explore the interactive Gantt Chart samples.
