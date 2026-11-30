---
layout: post
title: Virtual Scroll in ASP.NET MVC Gantt Chart | Syncfusion
description: Learn how to enable virtual scrolling in Syncfusion ASP.NET MVC Gantt Chart to efficiently handle large datasets and improve performance.
keywords: asp.net mvc gantt virtual scroll, virtual scrolling, large datasets, performance optimization, scroll performance, syncfusion gantt chart
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll
platform: gantt-sdk
control: Virtual Scroll - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Virtual Scrolling in ASP.NET MVC Gantt Chart

Virtual Scroll support in Gantt allows you to load large amount of data without performance degradation. To enable Virtual Scrolling, you need to inject `VirtualScroll` module in Gantt.

## Row virtualization

Row virtualization allows you to load and render a large number of tasks in Gantt with effective performance. In this mode, all tasks are fetched initially from the datasource and rendered in the DOM within a compact viewport area.

The number of records displayed in the Gantt is determined by the height.

This mode can be enable by setting the `EnableVirtualization` property to `true`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Virtual-scroll.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll/virtual-scroll.cs %}
{% endhighlight %}
{% endtabs %}

![Alt text](./images/virtual-scroll.png)

## Configure dom virtualization

Dom virtualization improves scrolling performance when a Gantt chart contains many tasks. Rather than keeping every task row in the dom at once, it renders the rows in the viewport along with a buffer of nearby rows. Limiting the number of rendered row elements reduces dom workload and helps scrolling remain smooth.

### Enable dom virtualization

Set [EnableDomVirtualization](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_EnableDomVirtualization) to `true` in the Gantt configuration to enable dom virtualization. Use `DomVirtualizationSettings.RowBuffer` to configure the number of additional rows rendered around the visible rows. The default `RowBuffer` value is `20`.

The following example enables dom virtualization for a large dataset:

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll-cs3/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Dom-scroll.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll-cs3/virtual-scroll.cs %}
{% endhighlight %}
{% endtabs %}

![Dom Virtualization](./images/virtual-scroll.png)

## Timeline virtualization

Timeline virtualization allows you to load a data source having large timespan with high performance. Initially, it renders the timeline with thrice the width of the gantt element, while other timeline cells render on-demand during horizontal scrolling.

This mode can be enable by setting the [EnableTimelineVirtualization](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_EnableTimelineVirtualization) property to `true`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll-cs2/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Timeline-Virtual-scroll.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/gantt-chart/virtual-scroll-cs2/virtual-scroll.cs %}
{% endhighlight %}
{% endtabs %}

## Limitations for virtual scroll

- Due to the element height limitation in browsers, the maximum number of records loaded is limited by the browser capacity.
- Cell-based selection is not supported when virtualization is enabled.
- The number of records rendered will be determined by the `Height` property.
- It is necessary to mention the height of the Gantt in pixels when enabling Virtual Scrolling.
