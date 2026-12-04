---
layout: post
title: Expand and Collapse in .NET MAUI Gantt | Syncfusion
description: Learn how to expand and collapse parent tasks, collapse tasks on load, expand and collapse from code and handle the expand and collapse events in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Expand and Collapse in .NET MAUI Gantt

Tasks that have child tasks are displayed as parent tasks. The user can tap the expander icon of a parent task to show or hide its child tasks. The grid and the timeline chart stay in sync, so the task bars of the hidden child tasks are hidden too. You can also expand and collapse tasks from code and handle the related events.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Collapsing parent tasks on load

By default, all tasks are expanded when the data is loaded. Set the [CollapseAllParentTasks](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllParentTasks) property to `true` to collapse the parent tasks, so that only the root tasks are visible.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllParentTasks)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               CollapseAllParentTasks="True">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Child="Children"
                               Dependency="Predecessors"
                               Milestone="IsMilestone" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
GanttViewModel viewModel = new GanttViewModel();

gantt.CollapseAllParentTasks = true;
gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "Id",
    Name = "Name",
    StartDate = "StartDate",
    EndDate = "EndDate",
    Progress = "Progress",
    Child = "Children",
    Dependency = "Predecessors",
    Milestone = "IsMilestone"
};

gantt.DataSource = viewModel.Tasks;
Content = gantt;

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt collapsed parent tasks](images/expand-and-collapse/maui-gantt-collapsed-tasks.png)

## Expanding and collapsing all tasks

Use the following methods to expand or collapse every task. The synchronous methods, [ExpandAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAll) and [CollapseAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAll), and the asynchronous methods, [ExpandAllAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAllAsync) and [CollapseAllAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllAsync), give the same result. The asynchronous methods complete without waiting for the chart to be rebuilt.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAll)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<StackLayout>
    <HorizontalStackLayout Spacing="8">
        <Button Text="Expand all" Clicked="OnExpandAllClicked" />
        <Button Text="Collapse all" Clicked="OnCollapseAllClicked" />
    </HorizontalStackLayout>
    <gantt:SfGantt x:Name="gantt"
                   DataSource="{Binding Tasks}" />
</StackLayout>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

private void OnExpandAllClicked(object? sender, EventArgs e)
{
    gantt.ExpandAll();
}

private async void OnCollapseAllClicked(object? sender, EventArgs e)
{
    await gantt.CollapseAllAsync();
}

{% endhighlight %}
{% endtabs %}

## Expanding and collapsing a task

* [ExpandNode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandNode) and [CollapseNode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseNode) take the task object from your data source.
* [ExpandByKeyAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandByKeyAsync) and [CollapseByKeyAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseByKeyAsync) take the id of the task. They do nothing for an unknown id or when the `Id` field is not mapped.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandNode)

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

// Expand and collapse by task object.
GanttViewModel viewModel = (GanttViewModel)BindingContext;
GanttTask marketStudy = viewModel.Tasks[1];
gantt.ExpandNode(marketStudy);
gantt.CollapseNode(marketStudy);

// Expand and collapse by task id.
await gantt.ExpandByKeyAsync(6);
await gantt.CollapseByKeyAsync(6);

{% endhighlight %}
{% endtabs %}

N> The toolbar items `ExpandAll` and `CollapseAll` run the same actions. See [Editing](https://help.syncfusion.com/gantt-sdk/maui/gantt/editing) for the toolbar.

## Expand and collapse events

The Gantt raises the following events when a parent task expands or collapses. The events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object.

<table>
<tr>
<th>Event</th>
<th>Argument type</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding">Expanding</a></td>
<td><code>TreeGridNodeExpandingEventArgs</code></td>
<td>Occurs before a task expands. Set <code>Cancel</code> to <code>true</code> to keep the task collapsed.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanded">Expanded</a></td>
<td><code>TreeGridNodeExpandedEventArgs</code></td>
<td>Occurs after a task expanded and the visible tasks are refreshed.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsing">Collapsing</a></td>
<td><code>TreeGridNodeCollapsingEventArgs</code></td>
<td>Occurs before a task collapses. Set <code>Cancel</code> to <code>true</code> to keep the task expanded.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsed">Collapsed</a></td>
<td><code>TreeGridNodeCollapsedEventArgs</code></td>
<td>Occurs after a task collapsed and the visible tasks are refreshed.</td>
</tr>
</table>

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding)

The following sample keeps the task with the id `1` always expanded:

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Collapsing="OnCollapsing"
                           Expanded="OnExpanded" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.TreeGrid;

private void OnCollapsing(object? sender, TreeGridNodeCollapsingEventArgs e)
{
    if (e.Node is GanttTask task && task.Id == 1)
    {
        e.Cancel = true;
    }
}

private void OnExpanded(object? sender, TreeGridNodeExpandedEventArgs e)
{
    if (e.Node is GanttTask task)
    {
        System.Diagnostics.Debug.WriteLine($"{task.Name} expanded");
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Data Binding](https://help.syncfusion.com/gantt-sdk/maui/gantt/data-binding)
* [Events](https://help.syncfusion.com/gantt-sdk/maui/gantt/events)
