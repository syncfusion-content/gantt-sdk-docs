---
layout: post
title: Events in .NET MAUI Gantt | Syncfusion
description: Explore Syncfusion .NET MAUI Gantt events for task selection, editing, hierarchy changes, dependencies, drag and drop, dialogs, toolbars, and splitters.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Events in .NET MAUI Gantt

The events of the [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control are grouped in the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html) class. Access the group through the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) property of the Gantt. The `GanttEvents` object is created automatically, and event handlers can be attached directly.

## Attaching handlers

Set the handlers in XAML on a `GanttEvents` object, or attach them in code through `gantt.GanttEvents`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Created="OnCreated"
                           RowSelected="OnRowSelected" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Created += OnCreated;
gantt.GanttEvents.RowSelected += OnRowSelected;

{% endhighlight %}
{% endtabs %}

Some event argument classes belong to other Syncfusion® .NET MAUI controls that the Gantt uses internally. Add the matching `using` directive to the C# file: `Syncfusion.Maui.TreeGrid` for the selection, hierarchy and cell editing events, `Syncfusion.Maui.Toolbar` for the toolbar event, and `Syncfusion.Maui.GridSplitter` for the splitter events.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.


## Lifecycle events

### Loading

[Loading](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Loading) event occurs once before the Gantt builds its tasks and layout for the first time.

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to run setup code before the first render.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Loading="OnLoading" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Loading += OnLoading;

private void OnLoading(object? sender, EventArgs e)
{
    // Runs once, before the first layout.
    System.Diagnostics.Debug.WriteLine("Gantt loading");
}


{% endhighlight %}
{% endtabs %}

### Created

[Created](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Created) event occurs once after the first layout is rendered.


**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to run actions that require a rendered Gantt, such as scrolling to a date.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Created="OnCreated" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Created += OnCreated;

private async void OnCreated(object? sender, EventArgs e)
{
    // Runs once, after the first layout.
    await gantt.ScrollToTimelineAsync(new DateTime(2021, 5, 1));
}


{% endhighlight %}
{% endtabs %}

### DataBound

[DataBound](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DataBound) event occurs after the task data is processed and rendered.

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to hide a loading indicator after the data is shown.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents DataBound="OnDataBound" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.DataBound += OnDataBound;

private void OnDataBound(object? sender, EventArgs e)
{
    loadingIndicator.IsRunning = false;
}


{% endhighlight %}
{% endtabs %}

### Destroyed

[Destroyed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Destroyed) event occurs when the handler is detached and the control is being disposed.

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to release resources held by the Gantt.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Destroyed="OnDestroyed" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Destroyed += OnDestroyed;

private void OnDestroyed(object? sender, EventArgs e)
{
    System.Diagnostics.Debug.WriteLine("Gantt destroyed");
}


{% endhighlight %}
{% endtabs %}

## Selection events

### RowSelecting

[RowSelecting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting) event occurs before the selection changes.

**Event arguments**

The event provides the following data in `TreeGridSelectionChangingEventArgs`.

| Property | Description |
| --- | --- |
| <code>AddedRows</code> | The items that are about to be added to the selection. |
| <code>RemovedRows</code> | The items that are about to be removed from the selection. |
| <code>Cancel</code> | Set it to true to cancel the selection change. |

**Usage**

Use it to prevent some tasks from being selected.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowSelecting="OnRowSelecting" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.RowSelecting += OnRowSelecting;

private void OnRowSelecting(object? sender, TreeGridSelectionChangingEventArgs e)
{
    if (e.AddedRows.OfType<GanttTask>().Any(task => task.IsMilestone))
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### RowSelected

[RowSelected](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected) event occurs after the selection changes.

**Event arguments**

The event provides the following data in `TreeGridSelectionChangedEventArgs`.

| Property | Description |
| --- | --- |
| <code>AddedRows</code> | The items added to the selection. |
| <code>RemovedRows</code> | The items removed from the selection. |

**Usage**

Use it to show the details of the selected task.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowSelected="OnRowSelected" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.RowSelected += OnRowSelected;

private void OnRowSelected(object? sender, TreeGridSelectionChangedEventArgs e)
{
    if (e.AddedRows.OfType<GanttTask>().FirstOrDefault() is GanttTask task)
    {
        titleLabel.Text = task.Name;
    }
}


{% endhighlight %}
{% endtabs %}

## Hierarchy events

### Expanding

[Expanding](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding) event occurs before a parent task expands.

**Event arguments**

The event provides the following data in `TreeGridNodeExpandingEventArgs`.

| Property | Description |
| --- | --- |
| <code>Node</code> | The task that is expanding. |
| <code>Cancel</code> | Set it to true to keep the task collapsed. |

**Usage**

Use it to keep specific parent tasks collapsed.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Expanding="OnExpanding" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Expanding += OnExpanding;

private void OnExpanding(object? sender, TreeGridNodeExpandingEventArgs e)
{
    if (e.Node is GanttTask task && task.Id == 6)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### Expanded

[Expanded](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanded) event occurs after a parent task is expanded and the visible tasks are refreshed.

**Event arguments**

The event provides the following data in `TreeGridNodeExpandedEventArgs`.

| Property | Description |
| --- | --- |
| <code>Node</code> | The task that expanded. |

**Usage**

Use it to react to an expanded task.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Expanded="OnExpanded" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Expanded += OnExpanded;

private void OnExpanded(object? sender, TreeGridNodeExpandedEventArgs e)
{
    if (e.Node is GanttTask task)
    {
        System.Diagnostics.Debug.WriteLine($"{task.Name} expanded");
    }
}


{% endhighlight %}
{% endtabs %}

### Collapsing

[Collapsing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsing) event occurs before a parent task collapses.

**Event arguments**

The event provides the following data in `TreeGridNodeCollapsingEventArgs`.

| Property | Description |
| --- | --- |
| <code>Node</code> | The task that is collapsing. |
| <code>Cancel</code> | Set it to true to keep the task expanded. |

**Usage**

Use it to keep specific parent tasks expanded.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Collapsing="OnCollapsing" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Collapsing += OnCollapsing;

private void OnCollapsing(object? sender, TreeGridNodeCollapsingEventArgs e)
{
    if (e.Node is GanttTask task && task.Id == 1)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### Collapsed

[Collapsed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsed) event occurs after a parent task is collapsed and the visible tasks are refreshed.

**Event arguments**

The event provides the following data in `TreeGridNodeCollapsedEventArgs`.

| Property | Description |
| --- | --- |
| <code>Node</code> | The task that collapsed. |

**Usage**

Use it to react to a collapsed task.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents Collapsed="OnCollapsed" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.Collapsed += OnCollapsed;

private void OnCollapsed(object? sender, TreeGridNodeCollapsedEventArgs e)
{
    if (e.Node is GanttTask task)
    {
        System.Diagnostics.Debug.WriteLine($"{task.Name} collapsed");
    }
}


{% endhighlight %}
{% endtabs %}

## Editing events

### TaskbarEditing

[TaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing) event occurs before a task bar is dragged, resized or its progress is changed, and before a task is updated from code.

**Event arguments**

The event provides the following data in [TaskbarEditingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditingEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The task that is being edited. |
| <code>Action</code> | The editing action: ParentDrag, ChildDrag, MilestoneDrag, LeftResizing, RightResizing or ProgressResizing. |
| <code>EnablePredecessorValidation</code> | Set it to false to skip the predecessor validation for this edit. The default is the value of the EnablePredecessorValidation property of the Gantt. |
| <code>EnablePredecessorOffsetValidation</code> | Set it to true to prevent a task bar from being dragged beyond the date allowed by its predecessors. |
| <code>Cancel</code> | Set it to true to cancel the edit and leave the data unchanged. |

**Usage**

Use it to protect tasks, for example completed tasks, from changes.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskbarEditing="OnTaskbarEditing" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.TaskbarEditing += OnTaskbarEditing;

private void OnTaskbarEditing(object? sender, TaskbarEditingEventArgs e)
{
    if (e.Data is GanttTask task && task.Progress >= 100)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### TaskbarEdited

[TaskbarEdited](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited) event occurs after a task bar edit is committed to the data source.

**Event arguments**

The event provides the following data in [TaskbarEditedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The task after the edit. |
| <code>PreviousData</code> | A copy of the task taken before the edit. |
| <code>Action</code> | The editing action: ParentDrag, ChildDrag, MilestoneDrag, LeftResizing, RightResizing or ProgressResizing. |
| <code>ColumnName</code> | The mapping name of the edited column, when the edit came from a grid cell. |
| <code>RecordIndex</code> | The index of the edited task in the data source, or -1 when it is unknown. |

**Usage**

Use it to save the changed task to a database.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskbarEdited="OnTaskbarEdited" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.TaskbarEdited += OnTaskbarEdited;

private void OnTaskbarEdited(object? sender, TaskbarEditedEventArgs e)
{
    if (e.Data is GanttTask task && e.PreviousData is GanttTask previous)
    {
        System.Diagnostics.Debug.WriteLine($"{task.Name}: {previous.StartDate} -> {task.StartDate}");
    }
}


{% endhighlight %}
{% endtabs %}

### CellEditing

[CellEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_CellEditing) event occurs before a grid cell enters edit mode.

**Event arguments**

The event provides the following data in `TreeGridCurrentCellBeginEditEventArgs`.

| Property | Description |
| --- | --- |
| <code>Column</code> | The column of the cell that is being edited. |
| <code>RowColumnIndex</code> | The row and column index of the cell. |
| <code>Cancel</code> | Set it to true to keep the cell out of edit mode. |

**Usage**

Use it to make some columns read-only.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents CellEditing="OnCellEditing" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.CellEditing += OnCellEditing;

private void OnCellEditing(object? sender, TreeGridCurrentCellBeginEditEventArgs e)
{
    if (e.Column?.MappingName == "Id")
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### EndEdit

[EndEdit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_EndEdit) event occurs after an edit from a grid cell or from the edit dialog is committed.

**Event arguments**

The event provides the following data in `TaskbarEditedEventArgs`.

| Property | Description |
| --- | --- |
| <code>Data</code> | The task after the edit. |
| <code>PreviousData</code> | A copy of the task taken before the edit. |
| <code>Action</code> | The editing action. |
| <code>ColumnName</code> | The mapping name of the edited column. |
| <code>RecordIndex</code> | The index of the edited task in the data source, or -1 when it is unknown. |

**Usage**

Use it to react to a committed grid or dialog edit.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents EndEdit="OnEndEdit" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.EndEdit += OnEndEdit;

private void OnEndEdit(object? sender, TaskbarEditedEventArgs e)
{
    if (e.Data is GanttTask task)
    {
        System.Diagnostics.Debug.WriteLine($"{task.Name} edited in {e.ColumnName}");
    }
}


{% endhighlight %}
{% endtabs %}

## Dialog events

### DialogOpening

[DialogOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpening) event occurs before the add or edit dialog opens.

**Event arguments**

The event provides the following data in [GanttDialogOpenEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The task that is being edited. It is null when a task is added. |
| <code>IsEditAction</code> | true when the dialog opens to edit a task, and false when it opens to add a task. |
| <code>Cancel</code> | Set it to true to stop the dialog from opening. |

**Usage**

Use it to block the edit dialog for some tasks.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents DialogOpening="OnDialogOpening" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.DialogOpening += OnDialogOpening;

private void OnDialogOpening(object? sender, GanttDialogOpenEventArgs e)
{
    if (e.IsEditAction && e.Data is GanttTask task && task.IsMilestone)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### DialogOpened

[DialogOpened](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpened) event occurs after the add or edit dialog has opened.

**Event arguments**

The event provides the following data in [GanttDialogOpenedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenedEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Action</code> | True when the dialog is opened to edit a task, and false when it is opened to add a task. |
| <code>Data</code> | The task that is associated with the dialog. |

**Usage**

Use it to log or track how the dialog is used.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents DialogOpened="OnDialogOpened" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.DialogOpened += OnDialogOpened;

private void OnDialogOpened(object? sender, GanttDialogOpenedEventArgs e)
{
    System.Diagnostics.Debug.WriteLine(e.Action ? "Edit dialog opened" : "Add dialog opened");
}


{% endhighlight %}
{% endtabs %}

### DialogClosing

[DialogClosing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogClosing) event occurs before the add or edit dialog closes.

**Event arguments**

The event provides the following data in [GanttDialogCloseEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogCloseEventArgs.html).

| Property | Description |
| --- | --- |
| <code>CloseBy</code> | How the dialog is closed: Icon, Cancel, Escape, Save or Enter. |
| <code>Data</code> | The task that is edited or added. |
| <code>DialogType</code> | The type of the dialog: Add or Edit. |
| <code>Cancel</code> | Set it to true to keep the dialog open. |

**Usage**

Use it to validate the values before the dialog closes.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents DialogClosing="OnDialogClosing" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.DialogClosing += OnDialogClosing;

private void OnDialogClosing(object? sender, GanttDialogCloseEventArgs e)
{
    if (e.CloseBy == CloseAction.Save && e.Data is GanttTask task && string.IsNullOrWhiteSpace(task.Name))
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

## Toolbar events

### OnToolbarClick

[ToolbarClicked](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_ToolbarClicked) event occurs when a custom toolbar item is tapped. The built-in items, such as Add and Delete, run their own action and do not raise this event.

**Event arguments**

The event provides the following data in `ToolbarTappedEventArgs`.

| Property | Description |
| --- | --- |
| <code>NewToolbarItem</code> | The toolbar item that was tapped. |
| <code>PreviousToolbarItem</code> | The toolbar item that was tapped before. |

**Usage**

Use it to run a custom command from an `SfToolbarItem` in the [Toolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Toolbar) collection.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents OnToolbarClick="OnOnToolbarClick" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.OnToolbarClick += OnOnToolbarClick;

private void OnOnToolbarClick(object? sender, ToolbarTappedEventArgs e)
{
    System.Diagnostics.Debug.WriteLine(e.NewToolbarItem?.Name);
}


{% endhighlight %}
{% endtabs %}

## Dependency events

### TaskConnectorChanging

[TaskConnectorChanging](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanging) event occurs before a change of the predecessors of a task is committed.


**Event arguments**

The event provides the following data in [TaskConnectorChangeEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangeEventArgs.html).

| Property | Description |
| --- | --- |
| <code>IsStartPredecessor</code> | true when the connection point of the predecessor is its start, and false when it is its finish. |
| <code>PredecessorData</code> | The predecessor task. |
| <code>SuccessorData</code> | The successor task. |
| <code>Cancel</code> | Set it to true to reject the change. |

**Usage**

Use it to reject a link between two tasks.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskConnectorChanging="OnTaskConnectorChanging" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.TaskConnectorChanging += OnTaskConnectorChanging;

private void OnTaskConnectorChanging(object? sender, TaskConnectorChangeEventArgs e)
{
    if (e.PredecessorData is GanttTask predecessor && predecessor.IsMilestone)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### TaskConnectorChanged

[TaskConnectorChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanged) event occurs after a change of the predecessors of a task is committed.

**Event arguments**

The event provides the following data in [TaskConnectorChangedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangedEventArgs.html).

| Property | Description |
| --- | --- |
| <code>IsStartPredecessor</code> | true when the connection point of the predecessor is its start. |
| <code>IsStartSuccessor</code> | true when the connection point of the successor is its start. |
| <code>PredecessorData</code> | The predecessor task. |
| <code>SuccessorData</code> | The successor task. |

**Usage**

Use it to save the new link.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskConnectorChanged="OnTaskConnectorChanged" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.TaskConnectorChanged += OnTaskConnectorChanged;

private void OnTaskConnectorChanged(object? sender, TaskConnectorChangedEventArgs e)
{
    if (e.PredecessorData is GanttTask predecessor && e.SuccessorData is GanttTask successor)
    {
        System.Diagnostics.Debug.WriteLine($"{predecessor.Name} -> {successor.Name}");
    }
}


{% endhighlight %}
{% endtabs %}

## Row drag and drop events

### RowDragStarting

[RowDragStarting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting) event occurs before a row drag begins.


**Event arguments**

The event provides the following data in [RowDragStartingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDragStartingEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The tasks of the rows that are about to be dragged. |
| <code>Cancel</code> | Set it to true to cancel the drag. |

**Usage**

Use it to stop some rows from being dragged.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowDragStarting="OnRowDragStarting" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.RowDragStarting += OnRowDragStarting;

private void OnRowDragStarting(object? sender, RowDragStartingEventArgs e)
{
    if (e.Data.OfType<GanttTask>().Any(task => task.IsMilestone))
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### RowDropping

[RowDropping](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping) event occurs before a drop is committed.

**Event arguments**

The event provides the following data in [RowDroppingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppingEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The tasks of the dragged rows. |
| <code>TargetData</code> | The task of the target row. |
| <code>DropPosition</code> | DropAbove, DropBelow or DropAsChild. |
| <code>PreviousParentData</code> | The current parent of the first dragged row, or null for a root task. |
| <code>NewParentData</code> | The parent after the drop, or null for a root task. |
| <code>Cancel</code> | Set it to true to cancel the drop. |

**Usage**

Use it to restrict where rows can be dropped.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowDropping="OnRowDropping" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.RowDropping += OnRowDropping;

private void OnRowDropping(object? sender, RowDroppingEventArgs e)
{
    if (e.NewParentData is GanttTask parent && parent.IsMilestone)
    {
        e.Cancel = true;
    }
}


{% endhighlight %}
{% endtabs %}

### RowDropped

[RowDropped](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped) event occurs after the hierarchy, the grid and the chart are synchronized.

**Event arguments**

The event provides the following data in [RowDroppedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppedEventArgs.html).

| Property | Description |
| --- | --- |
| <code>Data</code> | The tasks of the dragged rows. |
| <code>TargetData</code> | The task of the target row. |
| <code>DropPosition</code> | DropAbove, DropBelow or DropAsChild. |
| <code>PreviousParentData</code> | The previous parent of the first dragged row, or null for a root task. |
| <code>NewParentData</code> | The parent after the drop, or null for a root task. |

**Usage**

Use it to save the new hierarchy.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents RowDropped="OnRowDropped" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.RowDropped += OnRowDropped;

private void OnRowDropped(object? sender, RowDroppedEventArgs e)
{
    if (e.NewParentData is GanttTask parent)
    {
        System.Diagnostics.Debug.WriteLine($"Moved under {parent.Name}");
    }
}


{% endhighlight %}
{% endtabs %}

## Splitter events

### SplitterCreated

[SplitterCreated](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterCreated) event occurs once after the splitter is created, after the `Loading` event.

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to adjust the splitter after it is created.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents SplitterCreated="OnSplitterCreated" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.SplitterCreated += OnSplitterCreated;

private async void OnSplitterCreated(object? sender, EventArgs e)
{
    await gantt.SetSplitterPositionAsync("30%");
}


{% endhighlight %}
{% endtabs %}

### SplitterResizeStarted

[SplitterResizeStarted](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizeStarted) event occurs when splitter dragging starts.

**Event arguments**

The event provides the following data in `GridSplitterResizeStartedEventArgs`.

| Property | Description |
| --- | --- |
| <code>Cancel</code> | Set it to true to cancel the resize. |
| <code>Indexes</code> | The indexes of the panes that are resized. |
| <code>Panes</code> | The panes that are resized. |

**Usage**

Use it to prevent pane resizing.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents SplitterResizeStarted="OnSplitterResizeStarted" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.SplitterResizeStarted += OnSplitterResizeStarted;

private void OnSplitterResizeStarted(object? sender, GridSplitterResizeStartedEventArgs e)
{
    e.Cancel = true;
}


{% endhighlight %}
{% endtabs %}

### SplitterResizing

[SplitterResizing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizing) event occurs while the splitter is being dragged.

**Event arguments**

The event provides the following data in `GridSplitterResizingEventArgs`.

| Property | Description |
| --- | --- |
| <code>Indexes</code> | The indexes of the panes that are resized. |

**Usage**

Use it to follow the resize.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents SplitterResizing="OnSplitterResizing" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.SplitterResizing += OnSplitterResizing;

private void OnSplitterResizing(object? sender, GridSplitterResizingEventArgs e)
{
    System.Diagnostics.Debug.WriteLine("Splitter resizing");
}


{% endhighlight %}
{% endtabs %}

### SplitterResized

[SplitterResized](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResized) event occurs when splitter dragging ends.

**Event arguments**

The event provides the following data in `GridSplitterResizeEndedEventArgs`.

| Property | Description |
| --- | --- |
| <code>Indexes</code> | The indexes of the panes that were resized. |
| <code>Panes</code> | The panes that were resized. |

**Usage**

Use it to save the new splitter position.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents SplitterResized="OnSplitterResized" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>


{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttEvents.SplitterResized += OnSplitterResized;

private void OnSplitterResized(object? sender, GridSplitterResizeEndedEventArgs e)
{
    System.Diagnostics.Debug.WriteLine("Splitter resized");
}


{% endhighlight %}
{% endtabs %}

## See also

* [Properties](/gantt-sdk/maui/gantt-chart/properties)
* [Selection](/gantt-sdk/maui/gantt-chart/selection)
* [Editing](/gantt-sdk/maui/gantt-chart/editing)
