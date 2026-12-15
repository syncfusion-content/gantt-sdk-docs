---
layout: post
title: Editing in .NET MAUI Gantt | Syncfusion
description: Edit tasks in the Syncfusion .NET MAUI Gantt control by changing grid values, resizing task bars, adding or deleting tasks, and using the toolbar.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Editing in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control supports editing task data in the grid, editing tasks by dragging and resizing their task bars, and adding and deleting tasks. Editing is turned off by default. The editing options are grouped in the [EditSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EditSettings) property, which holds a [GanttEditSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html) object.


The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Enabling editing

The following table lists the options of `GanttEditSettings`. All of them are `false` by default.

| Property | Description |
| --- | --- |
| [AllowEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowEditing) | Allows editing the task data in the grid. |
| [AllowTaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowTaskbarEditing) | Allows dragging, resizing and changing the progress of task bars in the chart. This option is independent of <code>AllowEditing</code>. |
| [AllowAdding](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowAdding) | Allows adding new tasks. |
| [AllowDeleting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowDeleting) | Allows deleting tasks. |

### Steps

1. Create a `GanttEditSettings` object.
2. Set the required options to `true`.
3. Assign it to the `EditSettings` property of `SfGantt`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.EditSettings>
        <gantt:GanttEditSettings AllowEditing="True"
                                 AllowTaskbarEditing="True"
                                 AllowAdding="True"
                                 AllowDeleting="True" />
    </gantt:SfGantt.EditSettings>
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
gantt.EditSettings = new GanttEditSettings
{
    AllowEditing = true,
    AllowTaskbarEditing = true,
    AllowAdding = true,
    AllowDeleting = true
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

![MAUI Gantt editing](images/maui-gantt-editing.gif)

## Editing in the grid

When `AllowEditing` is `true`, the values of a task can be edited in the grid cells. A committed edit updates the bound task object. Editing in the grid depends on the columns shown, so see `Columns` to choose which task properties are displayed.

## Editing task bars

When `AllowTaskbarEditing` is `true`, a task can be edited directly in the chart:

* Drag a task bar to move the task to other dates.
* Drag the left or right edge of a task bar to change the start or end date.
* Drag the progress handle of a task bar to change the progress.

The dates and progress of the bound task object are updated when the interaction is completed. Use the [TaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing) and [TaskbarEdited](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited) events to react to these edits.

## Adding a task

When `AllowAdding` is `true`, use the [AddRecordAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddRecordAsync) method to add a task. Pass the new task object, and optionally the index of a visible row and a [RowPosition](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html) that says where to insert it relative to that row.

| RowPosition | Description |
| --- | --- |
| <code>Top</code> | Adds the task at the top of all rows. This is the default value. |
| <code>Bottom</code> | Adds the task at the bottom of all rows. |
| <code>Above</code> | Adds the task above the given row. |
| <code>Below</code> | Adds the task below the given row. |
| <code>Child</code> | Adds the task as a child of the given row. |

The `rowIndex` value is ignored for `Top` and `Bottom`.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

// Add a task at the bottom.
await gantt.AddRecordAsync(
    new GanttTask
    {
        Id = 100,
        Name = "Review",
        StartDate = new DateTime(2021, 5, 24),
        EndDate = new DateTime(2021, 5, 28)
    },
    null,
    RowPosition.Bottom);

// Add a task as a child of the third visible row.
await gantt.AddRecordAsync(
    new GanttTask
    {
        Id = 101,
        Name = "Review notes",
        StartDate = new DateTime(2021, 5, 24),
        EndDate = new DateTime(2021, 5, 25)
    },
    2,
    RowPosition.Child);

{% endhighlight %}
{% endtabs %}

To enter task details, call [OpenAddDialogAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenAddDialogAsync). It opens the add task dialog and does nothing when `AllowAdding` is `false`.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.OpenAddDialogAsync();

{% endhighlight %}
{% endtabs %}

## Updating a task

When `AllowEditing` is `true`, call [UpdateRecordByIDAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateRecordByIDAsync) with a task object that has the id of the task to update. The name, dates, milestone flag, progress and predecessors of that object replace the values of the stored task. To open the edit dialog for a task, call [OpenEditDialogAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenEditDialogAsync) with the task id, or without an id to edit the selected task.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.UpdateRecordByIDAsync(new GanttTask
{
    Id = 3,
    Name = "Target users (updated)",
    StartDate = new DateTime(2021, 4, 2),
    EndDate = new DateTime(2021, 4, 5),
    Progress = 80
});

// Open the edit dialog for task 3.
await gantt.OpenEditDialogAsync(3);

{% endhighlight %}
{% endtabs %}

## Deleting a task

When `AllowDeleting` is `true`, call [DeleteRecordAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DeleteRecordAsync) with a task id to delete that task. Without an id, the selected tasks are deleted. Deleting a task also deletes its children and the predecessor links that point to it.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

// Delete task 7.
await gantt.DeleteRecordAsync(7);

// Delete the selected tasks.
await gantt.DeleteRecordAsync();

{% endhighlight %}
{% endtabs %}

## Indenting and outdenting a task

Call [IndentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IndentAsync) to make the selected task a child of its previous sibling, and [OutdentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OutdentAsync) to move it one level up. Both do nothing without a selection.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.IndentAsync();
await gantt.OutdentAsync();

{% endhighlight %}
{% endtabs %}

## Toolbar

The [Toolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Toolbar) property shows a toolbar above the Gantt. Add the names of the built-in commands as strings: `Add`, `Edit`, `Delete`, `Update`, `Cancel`, `Indent`, `Outdent`, `ExpandAll` and `CollapseAll`. The names are not case-sensitive, and the items are shown in the specified order.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.EditSettings>
        <gantt:GanttEditSettings AllowEditing="True"
                                 AllowTaskbarEditing="True"
                                 AllowAdding="True"
                                 AllowDeleting="True" />
    </gantt:SfGantt.EditSettings>
    <gantt:SfGantt.Toolbar>
        <x:String>Add</x:String>
        <x:String>Edit</x:String>
        <x:String>Update</x:String>
        <x:String>Delete</x:String>
        <x:String>Cancel</x:String>
        <x:String>ExpandAll</x:String>
        <x:String>CollapseAll</x:String>
        <x:String>Indent</x:String>
        <x:String>Outdent</x:String>
    </gantt:SfGantt.Toolbar>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using System.Collections.ObjectModel;

gantt.Toolbar = new ObservableCollection<object>
{
    "Add", "Edit", "Update", "Delete", "Cancel",
    "ExpandAll", "CollapseAll", "Indent", "Outdent"
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt toolbar](images/maui-gantt-toolbar.gif)

To disable built-in toolbar items without removing them, call [EnableItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnableItems) with the [GanttToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html) values. A disabled item stays visible but cannot be tapped.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.EnableItems(new List<GanttToolbarItems> { GanttToolbarItems.Delete }, false);

{% endhighlight %}
{% endtabs %}

N> A `Syncfusion.Maui.Toolbar.SfToolbarItem` added to the `Toolbar` collection is always treated as a custom item. Tapping it raises the [OnToolbarClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_OnToolbarClick) event. Built-in commands run their action and do not raise this event.

## Editing events

The editing events belong to the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) object of the Gantt.

### TaskbarEditing

The [TaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing) event is raised before a task bar interaction (drag, resize or progress change) starts, and before an update through `UpdateRecordByIDAsync`. The [TaskbarEditingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditingEventArgs.html) provides:

* `Data` - the bound task object that is being edited.
* `Action` - the interaction: `ParentDrag`, `ChildDrag`, `MilestoneDrag`, `LeftResizing`, `RightResizing` or `ProgressResizing`.
* `EnablePredecessorValidation` - whether the dates are validated and updated from the predecessors. The default value is `true`.
* `EnablePredecessorOffsetValidation` - restricts dragging a task bar beyond the date allowed by its predecessor.
* `Cancel` - set to `true` to stop the edit and keep the data unchanged.

### TaskbarEdited

The [TaskbarEdited](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited) event is raised after the edit is committed to the data source. The [TaskbarEditedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html) provides `Data` (the task after the edit), `PreviousData` (a snapshot taken before the edit), `Action`, `ColumnName` (the edited column, when applicable) and `RecordIndex` (the index of the edited record, or -1 when unknown).

### CellEditing and EndEdit

The [CellEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_CellEditing) event is raised before a grid cell enters edit mode. Set `Cancel` to `true` to prevent editing the cell. The [EndEdit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_EndEdit) event is raised after an edit from a cell or the dialog is committed, and it provides `TaskbarEditedEventArgs`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskbarEditing="OnTaskbarEditing"
                           TaskbarEdited="OnTaskbarEdited" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

private void OnTaskbarEditing(object? sender, TaskbarEditingEventArgs e)
{
    // Do not allow milestones to be dragged.
    if (e.Action == "MilestoneDrag")
    {
        e.Cancel = true;
    }
}

private void OnTaskbarEdited(object? sender, TaskbarEditedEventArgs e)
{
    if (e.Data is GanttTask task)
    {
        Title = task.Name + " moved to " + task.StartDate.ToShortDateString();
    }
}

{% endhighlight %}
{% endtabs %}

The dialog events [DialogOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpening), [DialogOpened](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpened) and [DialogClosing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogClosing) are raised around the add and edit dialogs. See `Events` for the details of every event.

## See Also

* `Dependencies` explains how editing a task bar updates its predecessors.
* `Selection` explains how to select the task to edit.
