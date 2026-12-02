---
layout: post
title: Events in .NET MAUI Gantt | Syncfusion
description: Learn about the lifecycle, selection, hierarchy, editing, dialog, toolbar, dependency, row drag and drop and splitter events of the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Events in .NET MAUI Gantt

The events of the [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control are grouped in the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html) class. Access the group through the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) property of the Gantt. The `GanttEvents` object is created for you, so you only attach handlers to it.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html)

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

Some event argument classes belong to other Syncfusion® .NET MAUI controls that the Gantt uses internally. Add the matching `using` directive to your C# file: `Syncfusion.Maui.TreeGrid` for the selection, hierarchy and cell editing events, `Syncfusion.Maui.Toolbar` for the toolbar event, and `Syncfusion.Maui.GridSplitter` for the splitter events.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).


## Lifecycle events

### Loading

Occurs once before the Gantt builds its tasks and layout for the first time.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Loading)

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

Occurs once after the first layout is rendered.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Created)

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to run actions that need a rendered Gantt, such as scrolling to a date.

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

Occurs after the task data is processed and rendered.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DataBound)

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

Occurs when the handler is detached and the control is being disposed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Destroyed)

**Event arguments**

The event uses `EventArgs`, which has no extra data.

**Usage**

Use it to release the resources that you created for the Gantt.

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

Occurs before the selection changes.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting)

**Event arguments**

The event provides the following data in `TreeGridSelectionChangingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>AddedRows</code></td>
<td>The items that are about to be added to the selection.</td>
</tr>
<tr>
<td><code>RemovedRows</code></td>
<td>The items that are about to be removed from the selection.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to cancel the selection change.</td>
</tr>
</table>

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

Occurs after the selection changes.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected)

**Event arguments**

The event provides the following data in `TreeGridSelectionChangedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>AddedRows</code></td>
<td>The items added to the selection.</td>
</tr>
<tr>
<td><code>RemovedRows</code></td>
<td>The items removed from the selection.</td>
</tr>
</table>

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

Occurs before a parent task expands.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding)

**Event arguments**

The event provides the following data in `TreeGridNodeExpandingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Node</code></td>
<td>The task that is expanding.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to keep the task collapsed.</td>
</tr>
</table>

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

Occurs after a parent task expanded and the visible tasks are refreshed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanded)

**Event arguments**

The event provides the following data in `TreeGridNodeExpandedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Node</code></td>
<td>The task that expanded.</td>
</tr>
</table>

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

Occurs before a parent task collapses.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsing)

**Event arguments**

The event provides the following data in `TreeGridNodeCollapsingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Node</code></td>
<td>The task that is collapsing.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to keep the task expanded.</td>
</tr>
</table>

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

Occurs after a parent task collapsed and the visible tasks are refreshed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsed)

**Event arguments**

The event provides the following data in `TreeGridNodeCollapsedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Node</code></td>
<td>The task that collapsed.</td>
</tr>
</table>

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

Occurs before a task bar is dragged, resized or its progress is changed, and before a task is updated from code.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing)

**Event arguments**

The event provides the following data in `TaskbarEditingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task that is being edited.</td>
</tr>
<tr>
<td><code>Action</code></td>
<td>The editing action: ParentDrag, ChildDrag, MilestoneDrag, LeftResizing, RightResizing or ProgressResizing.</td>
</tr>
<tr>
<td><code>EnablePredecessorValidation</code></td>
<td>Set it to false to skip the predecessor validation for this edit. The default is the value of the EnablePredecessorValidation property of the Gantt.</td>
</tr>
<tr>
<td><code>EnablePredecessorOffsetValidation</code></td>
<td>Set it to true to stop the user from dragging a task bar beyond the date that its predecessors allow.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to cancel the edit and leave the data unchanged.</td>
</tr>
</table>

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

Occurs after a task bar edit is committed to the data source.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited)

**Event arguments**

The event provides the following data in `TaskbarEditedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task after the edit.</td>
</tr>
<tr>
<td><code>PreviousData</code></td>
<td>A copy of the task taken before the edit.</td>
</tr>
<tr>
<td><code>Action</code></td>
<td>The editing action: ParentDrag, ChildDrag, MilestoneDrag, LeftResizing, RightResizing or ProgressResizing.</td>
</tr>
<tr>
<td><code>ColumnName</code></td>
<td>The mapping name of the edited column, when the edit came from a grid cell.</td>
</tr>
<tr>
<td><code>RecordIndex</code></td>
<td>The index of the edited task in the data source, or -1 when it is unknown.</td>
</tr>
</table>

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

Occurs before a grid cell enters edit mode.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_CellEditing)

**Event arguments**

The event provides the following data in `TreeGridCurrentCellBeginEditEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Column</code></td>
<td>The column of the cell that is being edited.</td>
</tr>
<tr>
<td><code>RowColumnIndex</code></td>
<td>The row and column index of the cell.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to keep the cell out of edit mode.</td>
</tr>
</table>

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

Occurs after an edit from a grid cell or from the edit dialog is committed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_EndEdit)

**Event arguments**

The event provides the following data in `TaskbarEditedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task after the edit.</td>
</tr>
<tr>
<td><code>PreviousData</code></td>
<td>A copy of the task taken before the edit.</td>
</tr>
<tr>
<td><code>Action</code></td>
<td>The editing action.</td>
</tr>
<tr>
<td><code>ColumnName</code></td>
<td>The mapping name of the edited column.</td>
</tr>
<tr>
<td><code>RecordIndex</code></td>
<td>The index of the edited task in the data source, or -1 when it is unknown.</td>
</tr>
</table>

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

Occurs before the add or edit dialog opens.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpening)

**Event arguments**

The event provides the following data in `GanttDialogOpenEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task that is being edited. It is null when a task is added.</td>
</tr>
<tr>
<td><code>IsEditAction</code></td>
<td>true when the dialog opens to edit a task, and false when it opens to add a task.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to stop the dialog from opening.</td>
</tr>
</table>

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

Occurs after the add or edit dialog opened.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpened)

**Event arguments**

The event provides the following data in `GanttDialogOpenedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Action</code></td>
<td>true when the dialog opened to edit a task, and false when it opened to add a task.</td>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task that is associated with the dialog.</td>
</tr>
</table>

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

Occurs before the add or edit dialog closes.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogClosing)

**Event arguments**

The event provides the following data in `GanttDialogCloseEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>CloseBy</code></td>
<td>How the dialog is closed: Icon, Cancel, Escape, Save or Enter.</td>
</tr>
<tr>
<td><code>Data</code></td>
<td>The task that is edited or added.</td>
</tr>
<tr>
<td><code>DialogType</code></td>
<td>The type of the dialog: Add or Edit.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to keep the dialog open.</td>
</tr>
</table>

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

Occurs when a custom toolbar item is tapped. The built-in items, such as Add and Delete, run their own action and do not raise this event.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_OnToolbarClick)

**Event arguments**

The event provides the following data in `ToolbarTappedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>NewToolbarItem</code></td>
<td>The toolbar item that was tapped.</td>
</tr>
<tr>
<td><code>PreviousToolbarItem</code></td>
<td>The toolbar item that was tapped before.</td>
</tr>
</table>

**Usage**

Use it to run your own command from a custom `SfToolbarItem` that you add to the `Toolbar` collection.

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

Occurs before a change of the predecessors of a task is committed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanging)

**Event arguments**

The event provides the following data in `TaskConnectorChangeEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>IsStartPredecessor</code></td>
<td>true when the connection point of the predecessor is its start, and false when it is its finish.</td>
</tr>
<tr>
<td><code>PredecessorData</code></td>
<td>The predecessor task.</td>
</tr>
<tr>
<td><code>SuccessorData</code></td>
<td>The successor task.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to reject the change.</td>
</tr>
</table>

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

Occurs after a change of the predecessors of a task is committed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanged)

**Event arguments**

The event provides the following data in `TaskConnectorChangedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>IsStartPredecessor</code></td>
<td>true when the connection point of the predecessor is its start.</td>
</tr>
<tr>
<td><code>IsStartSuccessor</code></td>
<td>true when the connection point of the successor is its start.</td>
</tr>
<tr>
<td><code>PredecessorData</code></td>
<td>The predecessor task.</td>
</tr>
<tr>
<td><code>SuccessorData</code></td>
<td>The successor task.</td>
</tr>
</table>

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

Occurs before a row drag begins.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting)

**Event arguments**

The event provides the following data in `RowDragStartingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The tasks of the rows that are about to be dragged.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to cancel the drag.</td>
</tr>
</table>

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

Occurs before a drop is committed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping)

**Event arguments**

The event provides the following data in `RowDroppingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The tasks of the dragged rows.</td>
</tr>
<tr>
<td><code>TargetData</code></td>
<td>The task of the target row.</td>
</tr>
<tr>
<td><code>DropPosition</code></td>
<td>DropAbove, DropBelow or DropAsChild.</td>
</tr>
<tr>
<td><code>PreviousParentData</code></td>
<td>The current parent of the first dragged row, or null for a root task.</td>
</tr>
<tr>
<td><code>NewParentData</code></td>
<td>The parent after the drop, or null for a root task.</td>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to cancel the drop.</td>
</tr>
</table>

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

Occurs after the hierarchy, the grid and the chart are synchronized.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped)

**Event arguments**

The event provides the following data in `RowDroppedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Data</code></td>
<td>The tasks of the dragged rows.</td>
</tr>
<tr>
<td><code>TargetData</code></td>
<td>The task of the target row.</td>
</tr>
<tr>
<td><code>DropPosition</code></td>
<td>DropAbove, DropBelow or DropAsChild.</td>
</tr>
<tr>
<td><code>PreviousParentData</code></td>
<td>The previous parent of the first dragged row, or null for a root task.</td>
</tr>
<tr>
<td><code>NewParentData</code></td>
<td>The parent after the drop, or null for a root task.</td>
</tr>
</table>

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

Occurs once after the splitter is created, after the Loading event.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterCreated)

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

Occurs when the user starts to drag the splitter.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizeStarted)

**Event arguments**

The event provides the following data in `GridSplitterResizeStartedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Cancel</code></td>
<td>Set it to true to cancel the resize.</td>
</tr>
<tr>
<td><code>Indexes</code></td>
<td>The indexes of the panes that are resized.</td>
</tr>
<tr>
<td><code>Panes</code></td>
<td>The panes that are resized.</td>
</tr>
</table>

**Usage**

Use it to stop the user from resizing the panes.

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

Occurs while the user drags the splitter.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizing)

**Event arguments**

The event provides the following data in `GridSplitterResizingEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Indexes</code></td>
<td>The indexes of the panes that are resized.</td>
</tr>
</table>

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

Occurs when the user stops dragging the splitter.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResized)

**Event arguments**

The event provides the following data in `GridSplitterResizeEndedEventArgs`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><code>Indexes</code></td>
<td>The indexes of the panes that were resized.</td>
</tr>
<tr>
<td><code>Panes</code></td>
<td>The panes that were resized.</td>
</tr>
</table>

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

## Output

![MAUI Gantt events](images/events/gantt-events.png)

## See also

* [Properties](https://help.syncfusion.com/gantt-sdk/maui/gantt/properties)
* [Selection](https://help.syncfusion.com/gantt-sdk/maui/gantt/selection)
* [Editing](https://help.syncfusion.com/gantt-sdk/maui/gantt/editing)
