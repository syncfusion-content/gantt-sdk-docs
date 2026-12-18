---
layout: post
title: Data Binding in .NET MAUI Gantt | Syncfusion
description: Learn how to bind hierarchical and flat task collections, observable collections and view models to the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Data Binding in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control is bound to a collection of task objects through the [DataSource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource) property. The [GanttTaskFields](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttTaskFields) property tells the Gantt which properties of the task class supply the id, name, dates, progress, children and dependencies.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Binding a hierarchical collection

When each task holds its own child tasks, expose the children through a property and set that property name to [Child](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child). A task that has children is displayed as a parent task, and its children are shown beneath it.


### Steps

1. Add a property that holds the child tasks to the task class (for example, `Children`).
2. Bind the root-level tasks to `DataSource`.
3. Set `GanttTaskFields.Child` to the name of the child collection property.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:gantt="clr-namespace:Syncfusion.Maui.Gantt;assembly=Syncfusion.Maui.Gantt"
             xmlns:local="clr-namespace:YourAppNamespace;assembly=YourAppName"
             x:Class="YourAppNamespace.MainPage">
    <ContentPage.BindingContext>
        <local:GanttViewModel />
    </ContentPage.BindingContext>
    <gantt:SfGantt x:Name="gantt"
                   DataSource="{Binding Tasks}">
        <gantt:SfGantt.LabelSettings>
            <gantt:GanttLabelSettings TaskLabel="Progress" />
        </gantt:SfGantt.LabelSettings>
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
</ContentPage>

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
    Dependency = "Predecessors",
    Milestone = "IsMilestone"
};
gantt.DataSource = viewModel.Tasks;
Content = gantt;

{% endhighlight %}
{% highlight c# tabtitle="GanttTask.cs" %}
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
{% highlight c# tabtitle="GanttViewModel.cs" %}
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
            StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 8),Progress=40,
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

![MAUI Gantt bound to a hierarchical collection](images/maui-gantt-hierarchical-data-binding.png)

## Binding a flat collection

When the tasks are stored in a single flat list, each task refers to its parent through a parent id. Set [ParentId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId) to the name of the property that holds the parent task id. The Gantt builds the hierarchy from these ids. A task with a `null` parent id is a root task.

### Steps

1. Create a task class with an id and a nullable parent id property.
2. Add all tasks to one flat collection.
3. Set `GanttTaskFields.ParentId` instead of `Child`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.LabelSettings>
        <gantt:GanttLabelSettings TaskLabel ="Progress" />
    </gantt:SfGantt.LabelSettings>
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Dependency="Predecessors" />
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
    EndDate = "EndDate",
    Progress = "Progress",
    Dependency = "Predecessors"
};
gantt.DataSource = new FlatViewModel().Tasks;
Content = gantt;

{% endhighlight %}
{% highlight c# tabtitle="FlatTask.cs" %}

using System;

public class FlatTask
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public double Progress { get; set; }
    public string? Predecessors { get; set; }
}

{% endhighlight %}
{% highlight c# tabtitle="FlatViewModel.cs" %}

using System;
using System.Collections.Generic;

public class FlatViewModel
{
    public IList<FlatTask> Tasks { get; }

    public FlatViewModel()
    {
        Tasks = new List<FlatTask>
        {
            new FlatTask { Id = 1, Name = "Concept", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 28), Progress = 74 },
            new FlatTask { Id = 2,  Name = "Menu idea", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 14), Progress = 100 },
            new FlatTask { Id = 3, Name = "Costing", StartDate = new DateTime(2024, 2, 15), EndDate = new DateTime(2024, 2, 21), Progress = 83, Predecessors = "2FS" },
            new FlatTask { Id = 4, Name = "Team", StartDate = new DateTime(2024, 2, 22), EndDate = new DateTime(2024, 3, 15), Progress = 13 },
            new FlatTask { Id = 5,  Name = "Chef hire", StartDate = new DateTime(2024, 2, 22), EndDate = new DateTime(2024, 2, 29), Progress = 34, Predecessors = "3FS" },
            new FlatTask { Id = 6,  Name = "Training", StartDate = new DateTime(2024, 3, 1), EndDate = new DateTime(2024, 3, 15), Predecessors = "5FS" },
        };
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt bound to a flat collection](images/maui-gantt-flat-data-binding.png)

## Refreshing the Gantt

Call the [RefreshAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RefreshAsync) method to render the Gantt again from the data source, for example after replacing many records at once. This expands every task, discards the selection and any edit in progress, and scrolls the chart back to the start.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.RefreshAsync();

{% endhighlight %}
{% endtabs %}

## See Also

* [Task Mapping](/gantt-sdk/maui/gantt-chart/task-mapping) explains how to map custom property names to Gantt task fields.
* [Editing](/gantt-sdk/maui/gantt-chart/editing) explains how to add, update and delete tasks.
