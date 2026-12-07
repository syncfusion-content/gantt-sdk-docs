---
layout: post
title: Task Mapping in .NET MAUI Gantt | Syncfusion
description: Map custom data to task fields in the Syncfusion .NET MAUI Gantt control, including IDs, names, dates, duration, progress, child tasks, and dependencies.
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

| Property | Description |
| --- | --- |
| [Id](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Id) | Unique identifier of the task. Predecessors refer to this value. |
| [Name](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Name) | Name of the task. |
| [StartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_StartDate) | Start date of the task. |
| [EndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_EndDate) | End date of the task. |
| [Duration](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration) | Duration of the task. |
| [Progress](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress) | Completion percentage of the task, from 0 to 100. |
| [Child](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child) | Collection of child tasks of the task. Used to build a nested hierarchy. |
| [ParentId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId) | Id of the parent task. Used to build the hierarchy from a flat collection. |
| [Dependency](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency) | Predecessor text of the task. For example, <code>"4FS+2D,5SS"</code>. |
| [Milestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone) | Boolean value that marks the task as a milestone. A milestone is drawn as a diamond at the task start date. |
| [Manual](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Manual) | Boolean value that marks the task as manually scheduled. |
| [BaseLineStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate) | Baseline start date of the task. |
| [BaseLineEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate) | Baseline end date of the task. |
| [Indicators](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Indicators) | Collection of indicators of the task. |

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

N> The task class used here needs a `Duration` property (for example, a `double`) in addition to the properties used in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Changing the mapping at run time

Every `GanttTaskFields` property can be changed while the application is running. The Gantt maps its tasks again with the new names.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GanttTaskFields.Name = "Title";

{% endhighlight %}
{% endtabs %}

## See Also

* [Data Binding](https://help.syncfusion.com/gantt-sdk/maui/gantt/data-binding) explains hierarchical, flat and observable bindings.
* [Taskbar Customization](https://help.syncfusion.com/gantt-sdk/maui/gantt/taskbar-customization) explains milestones, labels and baselines.
