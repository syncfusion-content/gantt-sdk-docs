---
layout: post
title: Dependencies in .NET MAUI Gantt | Syncfusion
description: Learn how to define task dependencies, use dependency types and lag, validate predecessors and change dependency connectors in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Dependencies in .NET MAUI Gantt

A dependency links two tasks so that the schedule of one task depends on the schedule of another. The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control reads the predecessors of each task from a text property, validates them, and draws a connector line between the linked task bars.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Defining predecessors

Map the property that holds the predecessors of a task to the [Dependency](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency) field of `GanttTaskFields`. The property is a string that contains the ids of the predecessor tasks.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency)

### Steps

1. Add a string property such as `Predecessors` to your task class.
2. Set it to the id of each predecessor task. Separate several predecessors with commas, for example `"3,4"`.
3. Map the property with `GanttTaskFields.Dependency`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Child="Children"
                               Dependency="Predecessors" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
GanttViewModel viewModel = new GanttViewModel();

gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "Id",
    Name = "Name",
    StartDate = "StartDate",
    EndDate = "EndDate",
    Progress = "Progress",
    Child = "Children",
    Dependency = "Predecessors"
};

gantt.DataSource = viewModel.Tasks;
Content = gantt;

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt dependencies](images/dependencies/gantt-dependencies.png)

## Dependency types

Add the dependency type after the task id. When you do not add a type, the Gantt uses `FS`. The [GanttDependencyType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html) enumeration lists the supported types.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html)

<table>
<tr>
<th>Type</th>
<th>Name</th>
<th>Meaning</th>
<th>Example</th>
</tr>
<tr>
<td><code>FS</code></td>
<td>Finish-to-Start</td>
<td>The successor starts after the predecessor finishes.</td>
<td><code>"2FS"</code> or <code>"2"</code></td>
</tr>
<tr>
<td><code>SS</code></td>
<td>Start-to-Start</td>
<td>The successor starts after the predecessor starts.</td>
<td><code>"2SS"</code></td>
</tr>
<tr>
<td><code>FF</code></td>
<td>Finish-to-Finish</td>
<td>The successor finishes after the predecessor finishes.</td>
<td><code>"2FF"</code></td>
</tr>
<tr>
<td><code>SF</code></td>
<td>Start-to-Finish</td>
<td>The successor finishes after the predecessor starts.</td>
<td><code>"2SF"</code></td>
</tr>
</table>

## Lag and lead

Add an offset after the type to delay or advance the successor. Use `+` for a delay (lag) and `-` for an advance (lead). The offset can use days, hours or minutes. Days are used when you do not add a unit.

| Predecessor text | Meaning |
|---|---|
| `"2FS+1d"` | Task 2, finish-to-start, with a one day delay. |
| `"3SS-2days"` | Task 3, start-to-start, two days earlier. |
| `"4FS+4h"` | Task 4, finish-to-start, with a four hour delay. |
| `"2FS+1d,3SS"` | Two predecessors in one task. |

The following view model shows tasks that use different types and a lag:

{% tabs %}
{% highlight c# tabtitle="GanttViewModel.cs" %}

public GanttViewModel()
{
    Tasks = new List<GanttTask>
    {
        new GanttTask { Id = 1, Name = "Design", StartDate = new DateTime(2024, 9, 2), EndDate = new DateTime(2024, 9, 6), Progress = 100 },
        new GanttTask { Id = 2, Name = "Build", StartDate = new DateTime(2024, 9, 9), EndDate = new DateTime(2024, 9, 17), Progress = 60, Predecessors = "1FS" },
        new GanttTask { Id = 3, Name = "Documentation", StartDate = new DateTime(2024, 9, 9), EndDate = new DateTime(2024, 9, 20), Predecessors = "2SS" },
        new GanttTask { Id = 4, Name = "Test", StartDate = new DateTime(2024, 9, 19), EndDate = new DateTime(2024, 9, 24), Predecessors = "2FS+1d" },
        new GanttTask { Id = 5, Name = "Release", StartDate = new DateTime(2024, 9, 25), EndDate = new DateTime(2024, 9, 25), Predecessors = "3FF,4FS", IsMilestone = true },
    };
}

{% endhighlight %}
{% endtabs %}

## Connector line appearance

Use the [ConnectorLineBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineBackground) property to change the color of the connector lines, and the [ConnectorLineWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineWidth) property to change their width in pixels. The default width is 1.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineBackground)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               ConnectorLineBackground="#E65100"
               ConnectorLineWidth="2" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ConnectorLineBackground = new SolidColorBrush(Color.FromArgb("#E65100"));
gantt.ConnectorLineWidth = 2;

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt connector line customization](images/dependencies/gantt-connector-lines.png)

## Allowed dependency types

The [DependencyTypes](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DependencyTypes) property sets the dependency types that can be used. A predecessor that uses another type is rejected, and the edit dialog offers only these types. The first item is the default type, which is used when a predecessor text has no type. By default, all four types are allowed.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DependencyTypes)

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.DependencyTypes = new List<GanttDependencyType>
{
    GanttDependencyType.FS,
    GanttDependencyType.SS
};

{% endhighlight %}
{% endtabs %}

## Validation and scheduling

Dependencies move the successor tasks when you edit a predecessor. The following properties control this behavior.

<table>
<tr>
<th>Property</th>
<th>Default</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnablePredecessorValidation">EnablePredecessorValidation</a></td>
<td><code>true</code></td>
<td>Validates the predecessors and uses them to schedule tasks. When <code>false</code>, the predecessor values are kept and the connectors are drawn, but dependency scheduling and validation are skipped.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoUpdatePredecessorOffset">AutoUpdatePredecessorOffset</a></td>
<td><code>true</code></td>
<td>Rewrites the offsets of the incoming predecessors of an edited task when its dates change. When <code>false</code>, the predecessor text is never changed by moving a task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ValidateManualTasksOnLinking">ValidateManualTasksOnLinking</a></td>
<td><code>false</code></td>
<td>Includes manually scheduled tasks in predecessor validation and scheduling. See <a href="https://help.syncfusion.com/gantt-sdk/maui/gantt/scheduling">Scheduling</a>.</td>
</tr>
</table>

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnablePredecessorValidation)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               EnablePredecessorValidation="True"
               AutoUpdatePredecessorOffset="False" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.EnablePredecessorValidation = true;
gantt.AutoUpdatePredecessorOffset = false;

{% endhighlight %}
{% endtabs %}

## Changing predecessors from code

Use the following methods to change the predecessors of a task. The task is identified by its id. The methods do nothing when the task id is unknown, when [AllowEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowEditing) is `false`, when a `TaskbarEditing` handler cancels the change, or when the new predecessor text is not valid. A predecessor text is not valid when it is malformed, refers to an unknown task, is a duplicate, refers to the task itself, links a parent task, or creates a cycle.

* [AddPredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddPredecessor) appends a predecessor to the existing ones.
* [UpdatePredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdatePredecessor) replaces the predecessors of a task.
* [RemovePredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RemovePredecessor) removes every predecessor of a task.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddPredecessor)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.EditSettings>
        <gantt:GanttEditSettings AllowEditing="True" />
    </gantt:SfGantt.EditSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.EditSettings = new GanttEditSettings { AllowEditing = true };

// Task 4 starts after task 2 finishes.
gantt.AddPredecessor(4, "2FS");

// Replace the predecessors of task 4.
gantt.UpdatePredecessor(4, "3SS+1d");

// Remove all predecessors of task 4.
gantt.RemovePredecessor(4);

{% endhighlight %}
{% endtabs %}

## Dependency events

The `TaskConnectorChanging` and `TaskConnectorChanged` events notify you when the predecessors of a task change through an edit. Use `TaskConnectorChanging` to reject a change by setting `Cancel` to `true`.

<table>
<tr>
<th>Event</th>
<th>Argument type</th>
<th>Properties</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanging">TaskConnectorChanging</a></td>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangeEventArgs.html">TaskConnectorChangeEventArgs</a></td>
<td><code>IsStartPredecessor</code>, <code>PredecessorData</code>, <code>SuccessorData</code>, <code>Cancel</code></td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanged">TaskConnectorChanged</a></td>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangedEventArgs.html">TaskConnectorChangedEventArgs</a></td>
<td><code>IsStartPredecessor</code>, <code>IsStartSuccessor</code>, <code>PredecessorData</code>, <code>SuccessorData</code></td>
</tr>
</table>

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttEvents>
        <gantt:GanttEvents TaskConnectorChanging="OnTaskConnectorChanging"
                           TaskConnectorChanged="OnTaskConnectorChanged" />
    </gantt:SfGantt.GanttEvents>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

private void OnTaskConnectorChanging(object? sender, TaskConnectorChangeEventArgs e)
{
    // Do not allow a link from a milestone.
    if (e.PredecessorData is GanttTask predecessor && predecessor.IsMilestone)
    {
        e.Cancel = true;
    }
}

private void OnTaskConnectorChanged(object? sender, TaskConnectorChangedEventArgs e)
{
    if (e.PredecessorData is GanttTask predecessor && e.SuccessorData is GanttTask successor)
    {
        System.Diagnostics.Debug.WriteLine($"{predecessor.Name} -> {successor.Name}");
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Task Mapping](https://help.syncfusion.com/gantt-sdk/maui/gantt/task-mapping)
* [Scheduling](https://help.syncfusion.com/gantt-sdk/maui/gantt/scheduling)
* [Events](https://help.syncfusion.com/gantt-sdk/maui/gantt/events)
