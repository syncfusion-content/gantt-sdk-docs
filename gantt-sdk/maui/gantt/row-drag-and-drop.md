---
layout: post
title: Row Drag and Drop in .NET MAUI Gantt | Syncfusion
description: Learn how to reorder and reparent tasks by dragging rows in the grid, and how to cancel a drag or a drop with events in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Row Drag and Drop in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control lets the user drag a task row in the grid to change its position or its parent task. When the row is dropped, the Gantt writes the new hierarchy and row order back to your data source, and the grid and the timeline chart are updated.

N> Row drag and drop changes only the hierarchy and the order of the rows. The dates, the progress and the predecessors of the tasks are not edited.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Enabling row drag and drop

Set the [AllowRowDragAndDrop](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop) property to `true`. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop)

### Steps

1. Set `AllowRowDragAndDrop` to `true`.
2. Run the application. On touch platforms, long press a row and then drag it. On desktop platforms, click a row and drag it.
3. Drop the row on another row. The area of the target row where you drop decides the result:

| Area of the target row | Result |
|---|---|
| Top | The dragged row becomes the sibling above the target row. |
| Middle | The dragged row becomes the last child of the target row. |
| Bottom | The dragged row becomes the sibling below the target row. |

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               AllowRowDragAndDrop="True">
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

gantt.AllowRowDragAndDrop = true;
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

![MAUI Gantt row drag and drop](images/row-drag-and-drop/gantt-row-drag-and-drop.png)

## Row drag and drop events

The following events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object.

<table>
<tr>
<th>Event</th>
<th>Argument type</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting">RowDragStarting</a></td>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDragStartingEventArgs.html">RowDragStartingEventArgs</a></td>
<td>Occurs before a row drag begins. Set <code>Cancel</code> to <code>true</code> to cancel the drag.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping">RowDropping</a></td>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppingEventArgs.html">RowDroppingEventArgs</a></td>
<td>Occurs before a drop is committed. Set <code>Cancel</code> to <code>true</code> to cancel the drop and keep the hierarchy unchanged.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped">RowDropped</a></td>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppedEventArgs.html">RowDroppedEventArgs</a></td>
<td>Occurs after the hierarchy, the grid and the chart are synchronized.</td>
</tr>
</table>

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping)

### Event arguments

<table>
<tr>
<th>Property</th>
<th>Available in</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>All three</td>
<td>The task objects of the dragged rows.</td>
</tr>
<tr>
<td><code>TargetData</code></td>
<td><code>RowDropping</code>, <code>RowDropped</code></td>
<td>The task object of the target row.</td>
</tr>
<tr>
<td><code>DropPosition</code></td>
<td><code>RowDropping</code>, <code>RowDropped</code></td>
<td>Where the rows land relative to the target row: <code>DropAbove</code>, <code>DropBelow</code> or <code>DropAsChild</code>.</td>
</tr>
<tr>
<td><code>PreviousParentData</code></td>
<td><code>RowDropping</code>, <code>RowDropped</code></td>
<td>The current parent task of the first dragged row, or <code>null</code> for a root task.</td>
</tr>
<tr>
<td><code>NewParentData</code></td>
<td><code>RowDropping</code>, <code>RowDropped</code></td>
<td>The parent task the rows have after the drop, or <code>null</code> for a root task.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td><code>RowDragStarting</code>, <code>RowDropping</code></td>
<td>Set it to <code>true</code> to cancel the operation.</td>
</tr>
</table>

The following sample does not allow milestones to be dragged, and does not allow any task to be dropped as a child of a milestone:

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               AllowRowDragAndDrop="True">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowDragStarting="OnRowDragStarting"
                           RowDropping="OnRowDropping"
                           RowDropped="OnRowDropped" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.TreeGrid;

private void OnRowDragStarting(object? sender, RowDragStartingEventArgs e)
{
    if (e.Data.OfType<GanttTask>().Any(task => task.IsMilestone))
    {
        e.Cancel = true;
    }
}

private void OnRowDropping(object? sender, RowDroppingEventArgs e)
{
    if (e.DropPosition == TreeGridDropPosition.DropAsChild &&
        e.TargetData is GanttTask target && target.IsMilestone)
    {
        e.Cancel = true;
    }
}

private void OnRowDropped(object? sender, RowDroppedEventArgs e)
{
    if (e.NewParentData is GanttTask parent)
    {
        System.Diagnostics.Debug.WriteLine($"Moved under {parent.Name}");
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Data Binding](https://help.syncfusion.com/gantt-sdk/maui/gantt/data-binding)
* [Expand and Collapse](https://help.syncfusion.com/gantt-sdk/maui/gantt/expand-and-collapse)
* [Events](https://help.syncfusion.com/gantt-sdk/maui/gantt/events)
