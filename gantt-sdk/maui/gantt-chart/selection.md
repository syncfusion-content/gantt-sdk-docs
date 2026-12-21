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

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control supports task selection in the grid. The selection is synchronized between the grid and the timeline chart, so selecting a row also highlights its task bar. Selection options are configured through the [GanttSelectionSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttSelectionSettings) property.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Enabling and disabling selection

The [AllowSelection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSelection) property turns selection on or off. The default value is `true`. When it is `false`, no task can be selected. When this property is set back to `true`, the previous selection mode is restored.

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

Set the [SelectionMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionMode) property of [GanttSelectionSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html) to `Single` to allow one task to be selected at a time. Selecting another task clears the previous selection. This is the default value.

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
{% highlight C# tabtitle="GanttTask.cs" %}

using System;
using System.Collections.Generic;

public class GanttTask
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public double Progress { get; set; }
    public string? Predecessors { get; set; }
    public bool IsMilestone { get; set; }
    public IList<GanttTask>? Children { get; set; }
}

{% endhighlight %}
{% highlight C# tabtitle="GanttViewModel.cs" %}

using System;
using System.Collections.Generic;

public class GanttViewModel
{
    public IList<GanttTask> Tasks { get; }

    public GanttViewModel()
    {
        Tasks = new List<GanttTask>
        {
            new GanttTask
            {
                Id = 1, Name = "Concept",
                StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 8),
                Children = new List<GanttTask>
                {
                    new GanttTask { Id = 2, Name = "Product usage", StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 8), Progress = 30 },
                    new GanttTask { Id = 3, Name = "Target users", StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 4), Progress = 40 },
                    new GanttTask { Id = 4, Name = "Sketch & notes", StartDate = new DateTime(2021, 4, 5), EndDate = new DateTime(2021, 4, 8), Progress = 30, Predecessors = "2" },
                    new GanttTask { Id = 5, Name = "Approval", StartDate = new DateTime(2021, 4, 8), EndDate = new DateTime(2021, 4, 8), Predecessors = "3,4", IsMilestone = true },
                }
            },
            new GanttTask
            {
                Id = 6, Name = "Market study",
                StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 18), Progress = 30,
                Children = new List<GanttTask>
                {
                    new GanttTask
                    {
                        Id = 7, Name = "Demand study",
                        StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 12), Progress = 40,
                        Children = new List<GanttTask>
                        {
                            new GanttTask { Id = 8, Name = "Strengths", StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 12), Progress = 30, Predecessors = "5" },
                            new GanttTask { Id = 9, Name = "Opportunities", StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 12), Predecessors = "5" },
                        }
                    },
                    new GanttTask { Id = 10, Name = "Competitors", StartDate = new DateTime(2021, 4, 15), EndDate = new DateTime(2021, 4, 18), Progress = 30, Predecessors = "7,8" },
                    new GanttTask { Id = 11, Name = "Strength test", StartDate = new DateTime(2021, 4, 15), EndDate = new DateTime(2021, 4, 18), Progress = 40, Predecessors = "9" },
                    new GanttTask { Id = 12, Name = "Research done", StartDate = new DateTime(2021, 4, 18), EndDate = new DateTime(2021, 4, 18), Progress = 30, Predecessors = "10", IsMilestone = true },
                }
            },
            new GanttTask
            {
                Id = 13, Name = "Product design",
                StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 29),
                Children = new List<GanttTask>
                {
                    new GanttTask { Id = 14, Name = "Func design", StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 23), Progress = 30, Predecessors = "12" },
                    new GanttTask { Id = 15, Name = "Quality design", StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 23), Progress = 40, Predecessors = "12" },
                    new GanttTask { Id = 16, Name = "Reliability", StartDate = new DateTime(2021, 4, 24), EndDate = new DateTime(2021, 4, 25), Progress = 30, Predecessors = "15" },
                    new GanttTask { Id = 17, Name = "Raw materials", StartDate = new DateTime(2021, 4, 24), EndDate = new DateTime(2021, 4, 25), Predecessors = "15" },
                    new GanttTask
                    {
                        Id = 18, Name = "Cost plan",
                        StartDate = new DateTime(2021, 4, 26), EndDate = new DateTime(2021, 4, 29), Progress = 30, Predecessors = "17",
                        Children = new List<GanttTask>
                        {
                            new GanttTask { Id = 19, Name = "Mfg estimate", StartDate = new DateTime(2021, 4, 26), EndDate = new DateTime(2021, 4, 29), Progress = 40, Predecessors = "17" },
                            new GanttTask { Id = 20, Name = "Sell estimate", StartDate = new DateTime(2021, 4, 26), EndDate = new DateTime(2021, 4, 29), Progress = 30, Predecessors = "17" },
                        }
                    },
                }
            },
            new GanttTask { Id = 21, Name = "Prototype", StartDate = new DateTime(2021, 5, 17), EndDate = new DateTime(2021, 5, 22), Progress = 30, Predecessors = "18" },
            new GanttTask { Id = 22, Name = "Feedback", StartDate = new DateTime(2021, 5, 17), EndDate = new DateTime(2021, 5, 22), Predecessors = "21SS" },
            new GanttTask { Id = 23, Name = "Launch", StartDate = new DateTime(2021, 5, 23), EndDate = new DateTime(2021, 5, 23), Predecessors = "21,22", IsMilestone = true },
        };
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt single selection](images/maui-gantt-single-selection.png)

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

![MAUI Gantt multiple selection](images/maui-gantt-multiple-selection.png)

## Selection unit

The [SelectionType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionType) property decides whether a row or a single cell is selected. The default value is `Row`. Set it to `Cell` to select individual grid cells.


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

Use [GetSelectedRecordsAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRecordsAsync) to get the data objects of the selected tasks, and [ClearSelectionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ClearSelectionAsync) to clear the selection in the grid and the chart. When `SelectionType` is `Cell`, [SelectCellAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectCellAsync_) selects the cell of a task in a column and [GetSelectedRowCellIndexesAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRowCellIndexesAsync) returns the row and cell indexes of the selected cells.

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

Set [ScrollToTaskbarOnClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick) to `true` to scroll the chart horizontally so that the task bar of the selected row comes into view. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               ScrollToTaskbarOnClick="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ScrollToTaskbarOnClick = true;

{% endhighlight %}
{% endtabs %}

## Selection events

The selection events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object of the Gantt. Attach handlers in XAML through `SfGantt.GanttEvents`, or in code through `gantt.GanttEvents`.

### RowSelecting

The [RowSelecting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting) event is raised before the selection changes. Its event arguments are of type `TreeGridSelectionChangingEventArgs`. The `AddedRows` and `RemovedRows` properties hold the rows about to be selected or deselected. Set `Cancel` to `true` to stop the change.


### RowSelected

The [RowSelected](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected) event is raised after the selection changes. Its event arguments are of type `TreeGridSelectionChangedEventArgs`. The `AddedRows` and `RemovedRows` properties hold the rows that were selected and deselected.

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

## See Also

* [Editing](/gantt-sdk/maui/gantt-chart/editing) explains how to edit the selected task.
* [Events](/gantt-sdk/maui/gantt-chart/events) lists all the events of the Gantt control.
