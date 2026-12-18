---
layout: post
title: Sorting in .NET MAUI Gantt | Syncfusion
description: Learn how to sort tasks by single and multiple columns, sort from code and return to the unsorted order in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Sorting in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control can sort tasks by the values of the grid columns. The grid performs the sorting, and the timeline chart follows the order of the grid rows. The task hierarchy is preserved: the parent tasks and their child tasks are sorted by the same criteria.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Sorting by a single column

Set the [AllowSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSorting) property to `true`. A column header can then be tapped to sort the tasks by that column. Tap the header again to change the sort direction. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               AllowSorting="True">
    <gantt:SfGantt.LabelSettings>
        <gantt:GanttLabelSettings TaskLabel ="Progress" />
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

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
GanttViewModel viewModel = new GanttViewModel();

gantt.AllowSorting = true;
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

![MAUI Gantt sorting](images/maui-gantt-sorting.png)

## Sorting by multiple columns

Set the [AllowMultiSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowMultiSorting) property to `true` to sort by several columns at the same time. `AllowMultiSorting` takes precedence over `AllowSorting`: when it is `true`, the grid uses multiple sorting even when `AllowSorting` is `false`. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               AllowMultiSorting="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.AllowMultiSorting = true;

{% endhighlight %}
{% endtabs %}

## Sorting from code

The [SortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SortSettings) property holds a [GanttSortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html) object. Add `SortColumnDescription` objects to its [Columns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_Columns) collection to sort the tasks automatically. A `SortColumnDescription` has two properties:

* `ColumnName` is the mapping name of the column, which is the name of the property in the task class.
* `SortDirection` is the sort direction, `Ascending` or `Descending`.

A header tap also adds the new sort to this collection.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:gantt="clr-namespace:Syncfusion.Maui.Gantt;assembly=Syncfusion.Maui.Gantt"
             xmlns:treegrid="clr-namespace:Syncfusion.Maui.TreeGrid;assembly=Syncfusion.Maui.TreeGrid"
             x:Class="YourAppNamespace.MainPage">
    <gantt:SfGantt DataSource="{Binding Tasks}"
                   AllowSorting="True">
        <gantt:SfGantt.SortSettings>
            <gantt:GanttSortSettings>
                <gantt:GanttSortSettings.Columns>
                    <treegrid:SortColumnDescription ColumnName="Name"
                                                    SortDirection="Ascending" />
                </gantt:GanttSortSettings.Columns>
            </gantt:GanttSortSettings>
        </gantt:SfGantt.SortSettings>
    </gantt:SfGantt>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using System.ComponentModel;
using Syncfusion.Maui.TreeGrid;

gantt.AllowSorting = true;
gantt.SortSettings.Columns.Add(new SortColumnDescription
{
    ColumnName = "Name",
    SortDirection = ListSortDirection.Ascending
});

{% endhighlight %}
{% endtabs %}

N> Sorting is applied only when sorting is allowed and at least one sort column exists. Set `AllowSorting` or `AllowMultiSorting` to `true` before adding the sort columns.

## Returning to the unsorted order

Set the [AllowUnSort](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_AllowUnSort) property of `SortSettings` to `true` to allow a third header tap to remove the sort. A column then cycles through ascending, descending and unsorted. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               AllowSorting="True">
    <gantt:SfGantt.SortSettings>
        <gantt:GanttSortSettings AllowUnSort="True" />
    </gantt:SfGantt.SortSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.AllowSorting = true;
gantt.SortSettings.AllowUnSort = true;

{% endhighlight %}
{% endtabs %}

## See also

* [Columns](/gantt-sdk/maui/gantt-chart/columns)
* [Row Drag and Drop](/gantt-sdk/maui/gantt-chart/row-drag-and-drop)
