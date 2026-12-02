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

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control is bound to a collection of task objects through the [DataSource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource) property. The [GanttTaskFields](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttTaskFields) property tells the Gantt which properties of your task class supply the id, name, dates, progress, children and dependencies.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource)

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Binding a hierarchical collection

When each task holds its own child tasks, expose the children through a property and set that property name to [Child](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child). A task that has children is displayed as a parent task, and its children are shown beneath it.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child)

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
{% endtabs %}

## Output

![MAUI Gantt bound to a hierarchical collection](images/data-binding/hierarchical-data-binding.png)

## Binding a flat collection

When the tasks are stored in a single flat list, each task refers to its parent through a parent id. Set [ParentId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId) to the name of the property that holds the parent task id. The Gantt builds the hierarchy from these ids. A task with a `null` parent id is a root task.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId)

### Steps

1. Create a task class with an id and a nullable parent id property.
2. Add all tasks to one flat collection.
3. Set `GanttTaskFields.ParentId` instead of `Child`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               ParentId="ParentId"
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
    ParentId = "ParentId",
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
    public int? ParentId { get; set; }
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
            new FlatTask { Id = 1, ParentId = null, Name = "Concept", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 28), Progress = 74 },
            new FlatTask { Id = 2, ParentId = 1, Name = "Menu idea", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 14), Progress = 100 },
            new FlatTask { Id = 3, ParentId = 1, Name = "Costing", StartDate = new DateTime(2024, 2, 15), EndDate = new DateTime(2024, 2, 21), Progress = 83, Predecessors = "2FS" },
            new FlatTask { Id = 4, ParentId = null, Name = "Team", StartDate = new DateTime(2024, 2, 22), EndDate = new DateTime(2024, 3, 15), Progress = 13 },
            new FlatTask { Id = 5, ParentId = 4, Name = "Chef hire", StartDate = new DateTime(2024, 2, 22), EndDate = new DateTime(2024, 2, 29), Progress = 34, Predecessors = "3FS" },
            new FlatTask { Id = 6, ParentId = 4, Name = "Training", StartDate = new DateTime(2024, 3, 1), EndDate = new DateTime(2024, 3, 15), Predecessors = "5FS" },
        };
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt bound to a flat collection](images/data-binding/flat-data-binding.png)

## Binding an ObservableCollection

The Gantt listens to change notifications, so the chart stays in sync with the data:

* When the `DataSource` implements `INotifyCollectionChanged` (for example, `ObservableCollection<T>`), adding or removing a root-level task updates the Gantt.
* When a task class implements `INotifyPropertyChanged`, changing a property such as `StartDate`, `EndDate` or `Progress` updates the task bar.

Use `ObservableCollection<T>` for the root collection and raise `PropertyChanged` from the task properties that can change at run time.

{% tabs %}
{% highlight c# tabtitle="ObservableTask.cs" %}

using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Runtime.CompilerServices;

public class ObservableTask : INotifyPropertyChanged
{
    private DateTime endDate;
    private double progress;

    public event PropertyChangedEventHandler? PropertyChanged;

    public int Id { get; set; }
    public string? Name { get; set; }
    public DateTime StartDate { get; set; }
    public string? Predecessors { get; set; }
    public IList<ObservableTask>? Children { get; set; }

    public DateTime EndDate
    {
        get => endDate;
        set => SetProperty(ref endDate, value);
    }

    public double Progress
    {
        get => progress;
        set => SetProperty(ref progress, value);
    }

    private void SetProperty<T>(ref T field, T value, [CallerMemberName] string? name = null)
    {
        if (!EqualityComparer<T>.Default.Equals(field, value))
        {
            field = value;
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
        }
    }
}

{% endhighlight %}
{% endtabs %}

## Binding with MVVM

In an MVVM application, expose the task collection and the operations on it from the view model, and bind the Gantt to the view model in XAML. The following view model exposes an `ObservableCollection` and an `ICommand` that adds a task. The new task appears in the Gantt as soon as it is added to the collection.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:gantt="clr-namespace:Syncfusion.Maui.Gantt;assembly=Syncfusion.Maui.Gantt"
             xmlns:local="clr-namespace:YourAppNamespace;assembly=YourAppName"
             x:Class="YourAppNamespace.MainPage">
    <ContentPage.BindingContext>
        <local:ObservableGanttViewModel />
    </ContentPage.BindingContext>
    <Grid RowDefinitions="Auto,*">
        <Button Text="Add task" Command="{Binding AddTaskCommand}" />
        <gantt:SfGantt Grid.Row="1"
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
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="ObservableGanttViewModel.cs" %}

using System;
using System.Collections.ObjectModel;
using System.Windows.Input;
using Microsoft.Maui.Controls;

public class ObservableGanttViewModel
{
    private int nextId = 4;

    public ObservableCollection<ObservableTask> Tasks { get; }

    public ICommand AddTaskCommand { get; }

    public ObservableGanttViewModel()
    {
        Tasks = new ObservableCollection<ObservableTask>
        {
            new ObservableTask { Id = 1, Name = "Concept", StartDate = new DateTime(2024, 2, 12), EndDate = new DateTime(2024, 2, 16), Progress = 60 },
            new ObservableTask { Id = 2, Name = "Design", StartDate = new DateTime(2024, 2, 19), EndDate = new DateTime(2024, 2, 23), Progress = 20, Predecessors = "1" },
            new ObservableTask { Id = 3, Name = "Build", StartDate = new DateTime(2024, 2, 26), EndDate = new DateTime(2024, 3, 8), Predecessors = "2" },
        };

        AddTaskCommand = new Command(() =>
        {
            Tasks.Add(new ObservableTask
            {
                Id = nextId,
                Name = "Task " + nextId,
                StartDate = new DateTime(2024, 3, 11),
                EndDate = new DateTime(2024, 3, 15),
            });
            nextId++;
        });
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt bound with MVVM and ObservableCollection](images/data-binding/mvvm-data-binding.png)

## Refreshing the Gantt

Call the [RefreshAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RefreshAsync) method to render the Gantt again from the data source, for example after replacing many records at once. This expands every task, discards the selection and any edit in progress, and scrolls the chart back to the start.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RefreshAsync)

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.RefreshAsync();

{% endhighlight %}
{% endtabs %}

## See Also

* [Task Mapping](https://help.syncfusion.com/gantt-sdk/maui/gantt/task-mapping) explains how to map custom property names to Gantt task fields.
* [Editing](https://help.syncfusion.com/gantt-sdk/maui/gantt/editing) explains how to add, update and delete tasks.
