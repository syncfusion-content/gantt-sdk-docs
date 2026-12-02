---
layout: post
title: Selection in .NET MAUI Gantt | Syncfusion
description: Learn how to enable single and multiple task selection, select tasks programmatically and handle selection events in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Selection in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control lets users select tasks in the grid. The selection is synchronized between the grid and the timeline chart, so selecting a row also highlights its task bar. Selection options are configured through the [GanttSelectionSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttSelectionSettings) property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html)

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Enabling and disabling selection

The [AllowSelection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSelection) property turns selection on or off. The default value is `true`. When it is `false`, no task can be selected. When you set it back to `true`, the previous selection mode is restored.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSelection)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               AllowSelection="False" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.AllowSelection = false;

{% endhighlight %}
{% endtabs %}

## Single selection

Set the [SelectionMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionMode) property of `GanttSelectionSettings` to `Single` to allow one task to be selected at a time. Selecting another task clears the previous selection. This is the default value.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionMode)

### Steps

1. Create a `GanttSelectionSettings` object.
2. Set its `SelectionMode` property to `Single`.
3. Assign it to the `GanttSelectionSettings` property of `SfGantt`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttSelectionSettings>
        <gantt:GanttSelectionSettings SelectionMode="Single" />
    </gantt:SfGantt.GanttSelectionSettings>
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

using Syncfusion.Maui.TreeGrid;

SfGantt gantt = new SfGantt();
gantt.GanttSelectionSettings = new GanttSelectionSettings
{
    SelectionMode = TreeGridSelectionMode.Single
};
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
gantt.DataSource = new GanttViewModel().Tasks;
Content = gantt;

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt single selection](images/selection/single-selection.png)

## Multiple selection

Set `SelectionMode` to `Multiple` to allow more than one task to be selected. Selecting an additional task keeps the existing selection. Tapping a selected task again deselects it.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttSelectionSettings>
        <gantt:GanttSelectionSettings SelectionMode="Multiple" />
    </gantt:SfGantt.GanttSelectionSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttSelectionSettings.SelectionMode = TreeGridSelectionMode.Multiple;

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt multiple selection](images/selection/multiple-selection.png)

## Selection unit

The [SelectionType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionType) property decides whether a row or a single cell is selected. The default value is `Row`. Set it to `Cell` to select individual grid cells.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionType)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt.GanttSelectionSettings>
    <gantt:GanttSelectionSettings SelectionMode="Single" SelectionType="Cell" />
</gantt:SfGantt.GanttSelectionSettings>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttSelectionSettings.SelectionType = TreeGridSelectionUnit.Cell;

{% endhighlight %}
{% endtabs %}

## Selecting a row when the Gantt loads

Set the [SelectedRowIndex](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectedRowIndex) property to the zero-based index of the row to select when the Gantt loads. The index follows the current display order. The default value is `-1`, which selects nothing. The property does not follow later selection changes.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectedRowIndex)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               SelectedRowIndex="2" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.SelectedRowIndex = 2;

{% endhighlight %}
{% endtabs %}

## Getting and clearing the selection

Use [GetSelectedRecordsAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRecordsAsync) to get the data objects of the selected tasks, and [ClearSelectionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ClearSelectionAsync) to clear the selection in the grid and the chart. When `SelectionType` is `Cell`, [SelectCellAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectCellAsync) selects the cell of a task in a column and [GetSelectedRowCellIndexesAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRowCellIndexesAsync) returns the row and cell indexes of the selected cells.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRecordsAsync)

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

IList<object> selectedTasks = await gantt.GetSelectedRecordsAsync();
foreach (GanttTask task in selectedTasks)
{
    Console.WriteLine(task.Name);
}

await gantt.ClearSelectionAsync();

// Cell selection: select the first column of the third visible row.
gantt.GanttSelectionSettings.SelectionType = TreeGridSelectionUnit.Cell;
await gantt.SelectCellAsync(2, gantt.Columns[0]);

{% endhighlight %}
{% endtabs %}

N> `SelectCellAsync` does nothing unless `SelectionType` is `Cell`.

## Scrolling to the selected task bar

Set [ScrollToTaskbarOnClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick) to `true` to scroll the chart horizontally so that the task bar of the selected row comes into view. The default value is `false`. On Windows and Mac Catalyst, [EnableRowHover](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnableRowHover) highlights the row under the pointer.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               ScrollToTaskbarOnClick="True"
               EnableRowHover="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ScrollToTaskbarOnClick = true;
gantt.EnableRowHover = true;

{% endhighlight %}
{% endtabs %}

## Selection events

The selection events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object of the Gantt. Attach handlers in XAML through `SfGantt.GanttEvents`, or in code through `gantt.GanttEvents`.

### RowSelecting

The [RowSelecting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting) event is raised before the selection changes. Its event arguments are of type `TreeGridSelectionChangingEventArgs`. The `AddedRows` and `RemovedRows` properties hold the rows about to be selected or deselected. Set `Cancel` to `true` to stop the change.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting)

### RowSelected

The [RowSelected](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected) event is raised after the selection changes. Its event arguments are of type `TreeGridSelectionChangedEventArgs`. The `AddedRows` and `RemovedRows` properties hold the rows that were selected and deselected.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowSelecting="OnRowSelecting"
                           RowSelected="OnRowSelected" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.TreeGrid;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void OnRowSelecting(object? sender, TreeGridSelectionChangingEventArgs e)
    {
        // Prevent the selection of tasks that are already complete.
        if (e.AddedRows?.Count > 0 && e.AddedRows[0] is GanttTask task && task.Progress >= 100)
        {
            e.Cancel = true;
        }
    }

    private void OnRowSelected(object? sender, TreeGridSelectionChangedEventArgs e)
    {
        if (e.AddedRows?.Count > 0 && e.AddedRows[0] is GanttTask task)
        {
            Title = "Selected: " + task.Name;
        }
    }
}

{% endhighlight %}
{% endtabs %}

N> The items in `AddedRows` and `RemovedRows` are the task objects bound to the rows. Use a pattern match such as `is GanttTask task` so that other types are ignored safely.

## Output

![MAUI Gantt selection events](images/selection/selection-events.png)

## See Also

* [Editing](https://help.syncfusion.com/gantt-sdk/maui/gantt/editing) explains how to edit the selected task.
* [Events](https://help.syncfusion.com/gantt-sdk/maui/gantt/events) lists all the events of the Gantt control.
