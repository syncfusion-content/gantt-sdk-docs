---
layout: post
title: Row Drag and Drop in .NET MAUI Gantt | Syncfusion
description: Learn how to reorder and reparent tasks by dragging rows in the grid, and cancel a drag or a drop with events in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Row Drag and Drop in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control supports dragging a task row in the grid to change its position or its parent task. When the row is dropped, the Gantt writes the new hierarchy and row order back to the data source, and the grid and the timeline chart are updated.

N> Row drag and drop changes only the hierarchy and row order. Task dates, progress, and predecessors remain unchanged.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Enabling row drag and drop

Set the [AllowRowDragAndDrop](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop) property to `true`. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop)

### Steps

1. Set `AllowRowDragAndDrop` to `true`.
2. Run the application. On touch platforms, long-press a row before dragging it. On desktop platforms, click and drag a row.
3. Drop the row on another row. The drop location on the target row determines the result:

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

![MAUI Gantt row drag and drop](images/maui-gantt-row-drag-and-drop.gif)

## Row drag and drop events

The following events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object.

| Event | Argument type | Description |
| --- | --- | --- |
| [RowDragStarting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting) | [RowDragStartingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDragStartingEventArgs.html) | Occurs before a row drag begins. Set <code>Cancel</code> to <code>true</code> to cancel the drag. |
| [RowDropping](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping) | [RowDroppingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppingEventArgs.html) | Occurs before a drop is committed. Set <code>Cancel</code> to <code>true</code> to cancel the drop and keep the hierarchy unchanged. |
| [RowDropped](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped) | [RowDroppedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppedEventArgs.html) | Occurs after the row drop updates the hierarchy, grid, and chart. |

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping)

### Event arguments

| Property | Available in | Description |
| --- | --- | --- |
| <code>Data</code> | All three | The dragged task objects. |
| <code>TargetData</code> | <code>RowDropping</code>, <code>RowDropped</code> | The task object of the target row. |
| <code>DropPosition</code> | <code>RowDropping</code>, <code>RowDropped</code> | The drop location relative to the target row: <code>DropAbove</code>, <code>DropBelow</code> or <code>DropAsChild</code>. |
| <code>PreviousParentData</code> | <code>RowDropping</code>, <code>RowDropped</code> | The current parent task of the first dragged row, or <code>null</code> for a root task. |
| <code>NewParentData</code> | <code>RowDropping</code>, <code>RowDropped</code> | The parent task after the drop, or <code>null</code> for a root task. |
| <code>Cancel</code> | <code>RowDragStarting</code>, <code>RowDropping</code> | Set <code>Cancel</code> to <code>true</code> to cancel the operation. |

The following sample prevents milestone rows from being dragged and tasks from being dropped as children of milestones:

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

* `Data Binding`
* `Expand and Collapse`
* `Events`
