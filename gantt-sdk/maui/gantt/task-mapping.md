---
layout: post
title: Task Mapping in .NET MAUI Gantt | Syncfusion
description: Learn how to map custom data properties to Gantt task fields such as id, name, dates, duration, progress and dependencies in Syncfusion® .NET MAUI Gantt.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Task Mapping in .NET MAUI Gantt

Your task class can use any property names. The [GanttTaskFields](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html) class tells the [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control which property of your class supplies each task field. Every value you set is the **name** of a property in your task class, not the value itself. Assign the object to the [GanttTaskFields](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttTaskFields) property of `SfGantt`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html)

## Mapping properties

The following table lists the properties of `GanttTaskFields`.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Id" aria-label="Id API reference">Id</a></td>
<td>Unique identifier of the task. Predecessors refer to this value.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Name" aria-label="Name API reference">Name</a></td>
<td>Name of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_StartDate" aria-label="StartDate API reference">StartDate</a></td>
<td>Start date of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_EndDate" aria-label="EndDate API reference">EndDate</a></td>
<td>End date of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration" aria-label="Duration API reference">Duration</a></td>
<td>Duration of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress" aria-label="Progress API reference">Progress</a></td>
<td>Completion percentage of the task, from 0 to 100.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child" aria-label="Child API reference">Child</a></td>
<td>Collection of child tasks of the task. Used to build a nested hierarchy.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId" aria-label="ParentId API reference">ParentId</a></td>
<td>Id of the parent task. Used to build the hierarchy from a flat collection.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency" aria-label="Dependency API reference">Dependency</a></td>
<td>Predecessor text of the task. For example, <code>"4FS+2D,5SS"</code>.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone" aria-label="Milestone API reference">Milestone</a></td>
<td>Boolean value that marks the task as a milestone. A milestone is drawn as a diamond at the task start date.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Manual" aria-label="Manual API reference">Manual</a></td>
<td>Boolean value that marks the task as manually scheduled.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate" aria-label="BaseLineStartDate API reference">BaseLineStartDate</a></td>
<td>Baseline start date of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate" aria-label="BaseLineEndDate API reference">BaseLineEndDate</a></td>
<td>Baseline end date of the task.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Indicators" aria-label="Indicators API reference">Indicators</a></td>
<td>Collection of indicators of the task.</td>
</tr>
</table>

## Mapping a custom model

The following steps map a task class whose property names differ from the default names.

### Steps

1. Create the task class with your own property names.
2. Expose the tasks from a view model.
3. Set each `GanttTaskFields` property to the name of the matching property in the task class.

In the following sample, `TaskId` is the id, `Title` is the name, `From` and `To` are the dates, `Done` is the progress, `SubTasks` holds the children, `DependsOn` holds the predecessors, and `IsKeyDate` marks milestones.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:gantt="clr-namespace:Syncfusion.Maui.Gantt;assembly=Syncfusion.Maui.Gantt"
             xmlns:local="clr-namespace:YourAppNamespace;assembly=YourAppName"
             x:Class="YourAppNamespace.MainPage">
    <ContentPage.BindingContext>
        <local:ProjectViewModel />
    </ContentPage.BindingContext>
    <gantt:SfGantt x:Name="gantt"
                   DataSource="{Binding Tasks}">
        <gantt:SfGantt.GanttTaskFields>
            <gantt:GanttTaskFields Id="TaskId"
                                   Name="Title"
                                   StartDate="From"
                                   EndDate="To"
                                   Progress="Done"
                                   Child="SubTasks"
                                   Dependency="DependsOn"
                                   Milestone="IsKeyDate" />
        </gantt:SfGantt.GanttTaskFields>
    </gantt:SfGantt>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
ProjectViewModel viewModel = new ProjectViewModel();

gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "TaskId",
    Name = "Title",
    StartDate = "From",
    EndDate = "To",
    Progress = "Done",
    Child = "SubTasks",
    Dependency = "DependsOn",
    Milestone = "IsKeyDate"
};
gantt.DataSource = viewModel.Tasks;
Content = gantt;

{% endhighlight %}
{% highlight c# tabtitle="ProjectTask.cs" %}

using System;
using System.Collections.Generic;

public class ProjectTask
{
    public int TaskId { get; set; }
    public string? Title { get; set; }
    public DateTime From { get; set; }
    public DateTime To { get; set; }
    public double Done { get; set; }
    public string? DependsOn { get; set; }
    public bool IsKeyDate { get; set; }
    public IList<ProjectTask>? SubTasks { get; set; }
}

{% endhighlight %}
{% highlight c# tabtitle="ProjectViewModel.cs" %}

using System;
using System.Collections.Generic;

public class ProjectViewModel
{
    public IList<ProjectTask> Tasks { get; }

    public ProjectViewModel()
    {
        Tasks = new List<ProjectTask>
        {
            new ProjectTask
            {
                TaskId = 1, Title = "Planning",
                From = new DateTime(2024, 3, 4), To = new DateTime(2024, 3, 15),
                SubTasks = new List<ProjectTask>
                {
                    new ProjectTask { TaskId = 2, Title = "Gather requirements", From = new DateTime(2024, 3, 4), To = new DateTime(2024, 3, 8), Done = 100 },
                    new ProjectTask { TaskId = 3, Title = "Estimate effort", From = new DateTime(2024, 3, 11), To = new DateTime(2024, 3, 14), Done = 60, DependsOn = "2" },
                    new ProjectTask { TaskId = 4, Title = "Plan approved", From = new DateTime(2024, 3, 15), To = new DateTime(2024, 3, 15), DependsOn = "3", IsKeyDate = true },
                }
            },
            new ProjectTask
            {
                TaskId = 5, Title = "Development",
                From = new DateTime(2024, 3, 18), To = new DateTime(2024, 4, 5),
                SubTasks = new List<ProjectTask>
                {
                    new ProjectTask { TaskId = 6, Title = "Build features", From = new DateTime(2024, 3, 18), To = new DateTime(2024, 3, 29), Done = 20, DependsOn = "4" },
                    new ProjectTask { TaskId = 7, Title = "Test features", From = new DateTime(2024, 4, 1), To = new DateTime(2024, 4, 5), DependsOn = "6" },
                }
            },
        };
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt with custom task mapping](images/maui-gantt-task-mapping.png)

## Mapping the duration

Map [Duration](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration) when your data stores the length of a task instead of its end date. The duration is measured in days, and fractions are allowed. When a task has a start date and a duration, the Gantt calculates the end date. By default, the [AutoCalculateDateScheduling](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoCalculateDateScheduling) property is `true`, so the missing value among the start date, end date and duration is calculated from the other two.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               Duration="Duration"
                               Progress="Progress"
                               Child="Children" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "Id",
    Name = "Name",
    StartDate = "StartDate",
    Duration = "Duration",
    Progress = "Progress",
    Child = "Children"
};
gantt.DataSource = viewModel.Tasks;

{% endhighlight %}
{% endtabs %}

N> The task class used here needs a `Duration` property (for example, a `double`) in addition to the properties used in `Getting Started`.

## Changing the mapping at run time

Every `GanttTaskFields` property can be changed while the application is running. The Gantt maps its tasks again with the new names.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttTaskFields.Name = "Title";

{% endhighlight %}
{% endtabs %}

## See Also

* `Data Binding` explains hierarchical, flat and observable bindings.
* `Taskbar Customization` explains milestones, labels and baselines.
