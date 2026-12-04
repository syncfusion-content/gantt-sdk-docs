---
layout: post
title: Scheduling in .NET MAUI Gantt | Syncfusion
description: Learn how to use scheduling modes, work week, working hours, weekends and holidays to schedule tasks in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Scheduling in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control can schedule task dates for you. It uses the project calendar, which is made of the work week, the working hours and the holidays, together with the task dependencies. This page explains the scheduling modes and the calendar options.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Scheduling mode

The [TaskMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskMode) property sets how task dates are scheduled. The property accepts the values of the [GanttScheduleMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html) enumeration. The default value is `Auto`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskMode)

<table>
<tr>
<th>Mode</th>
<th>Description</th>
</tr>
<tr>
<td><code>Auto</code></td>
<td>The Gantt owns the task dates. The project calendar, dependencies and start date snapping apply, and the results are written back to the data source.</td>
</tr>
<tr>
<td><code>Manual</code></td>
<td>The task dates from the data source are used as they are, and the calendar is skipped.</td>
</tr>
<tr>
<td><code>Custom</code></td>
<td>The mode is chosen for each task through the <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Manual">Manual</a> task field. A task with a <code>null</code> or unmapped value is scheduled as <code>Auto</code>.</td>
</tr>
</table>

### Steps

1. Set the `TaskMode` property.
2. For the `Custom` mode, add a `bool` property such as `IsManual` to your task class and map it with `GanttTaskFields.Manual`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               TaskMode="Custom">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Child="Children"
                               Dependency="Predecessors"
                               Manual="IsManual" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
GanttViewModel viewModel = new GanttViewModel();

gantt.TaskMode = GanttScheduleMode.Custom;
gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "Id",
    Name = "Name",
    StartDate = "StartDate",
    EndDate = "EndDate",
    Progress = "Progress",
    Child = "Children",
    Dependency = "Predecessors",
    Manual = "IsManual"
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

    // true: the task dates are used as they are. false: the Gantt schedules the task.
    public bool IsManual { get; set; }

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
                StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 8),
                Children = new List<GanttTask>
                {
                    new GanttTask { Id = 2, Name = "Product usage", StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 8), Progress = 30, IsManual =true },
                    new GanttTask { Id = 3, Name = "Target users", StartDate = new DateTime(2021, 4, 2), EndDate = new DateTime(2021, 4, 4), Progress = 40, IsManual =true },
                    new GanttTask { Id = 4, Name = "Sketch & notes", StartDate = new DateTime(2021, 4, 5), EndDate = new DateTime(2021, 4, 8), Progress = 30, Predecessors = "2" },
                    new GanttTask { Id = 5, Name = "Approval", StartDate = new DateTime(2021, 4, 8), EndDate = new DateTime(2021, 4, 8), Predecessors = "3,4" },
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
                            new GanttTask { Id = 8, Name = "Strengths", StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 12), Progress = 30, Predecessors = "5", IsManual =true },
                            new GanttTask { Id = 9, Name = "Opportunities", StartDate = new DateTime(2021, 4, 9), EndDate = new DateTime(2021, 4, 12), Predecessors = "5" },
                        }
                    },
                    new GanttTask { Id = 10, Name = "Competitors", StartDate = new DateTime(2021, 4, 15), EndDate = new DateTime(2021, 4, 18), Progress = 30, Predecessors = "7,8" },
                    new GanttTask { Id = 11, Name = "Strength test", StartDate = new DateTime(2021, 4, 15), EndDate = new DateTime(2021, 4, 18), Progress = 40, Predecessors = "9" },
                    new GanttTask { Id = 12, Name = "Research done", StartDate = new DateTime(2021, 4, 18), EndDate = new DateTime(2021, 4, 18), Progress = 30, Predecessors = "10" },
                }
            },
            new GanttTask
            {
                Id = 13, Name = "Product design",
                StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 29),
                Children = new List<GanttTask>
                {
                    new GanttTask { Id = 14, Name = "Func design", StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 23), Progress = 30, Predecessors = "12", IsManual =true },
                    new GanttTask { Id = 15, Name = "Quality design", StartDate = new DateTime(2021, 4, 19), EndDate = new DateTime(2021, 4, 23), Progress = 40, Predecessors = "12", IsManual =true },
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
            new GanttTask { Id = 23, Name = "Launch", StartDate = new DateTime(2021, 5, 23), EndDate = new DateTime(2021, 5, 23), Predecessors = "21,22"},
        };
    }
}

{% endhighlight %}

{% endtabs %}
## Output

![MAUI Gantt scheduling mode](images/maui-gantt-scheduling-mode.png)

N> By default, the Gantt calculates the missing value among the start date, end date and duration of a task from the other two. Set the [AutoCalculateDateScheduling](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoCalculateDateScheduling) property to `false` to use the values of the data source as they are.

## Work week

The [WorkWeek](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_WorkWeek) property sets the working days of the week. The default is Monday to Friday. A task is not scheduled on the days that are outside the work week.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_WorkWeek)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:sys="clr-namespace:System;assembly=System.Runtime"
             xmlns:gantt="clr-namespace:Syncfusion.Maui.Gantt;assembly=Syncfusion.Maui.Gantt"
             x:Class="YourAppNamespace.MainPage">
    <gantt:SfGantt DataSource="{Binding Tasks}"
                   HighlightWeekends="True">
    </gantt:SfGantt>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.WorkWeek = new List<DayOfWeek>
{
    DayOfWeek.Monday,
    DayOfWeek.Tuesday,
    DayOfWeek.Wednesday,
    DayOfWeek.Thursday,
    DayOfWeek.Friday,
    DayOfWeek.Saturday
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt work week](images/maui-gantt-work-week.png)

## Working hours

The [DayWorkingTimeCollection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWorkingTimeCollection) property sets the working time ranges of a day. Each [GanttDayWorkingTime](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html) has a `From` and a `To` value in hours, from 0 to 24. When the collection is empty, the working hours are 08:00 to 12:00 and 13:00 to 17:00. A range that is not valid, such as `From` greater than or equal to `To`, is ignored.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWorkingTimeCollection)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}">
    <gantt:SfGantt.DayWorkingTimeCollection>
        <gantt:GanttDayWorkingTime From="9" To="12" />
        <gantt:GanttDayWorkingTime From="13" To="18" />
    </gantt:SfGantt.DayWorkingTimeCollection>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.DayWorkingTimeCollection = new ObservableCollection<GanttDayWorkingTime>
{
    new GanttDayWorkingTime(9, 12),
    new GanttDayWorkingTime(13, 18)
};

{% endhighlight %}
{% endtabs %}

## Weekends

Two properties control how the days outside the work week are handled:

* [IncludeWeekend](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IncludeWeekend) makes every day outside the `WorkWeek` a working day for scheduling, except holidays. The default is `false`.
* [HighlightWeekends](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_HighlightWeekends) highlights the days outside the `WorkWeek` in the timeline. It changes only how the timeline looks, and does not change the scheduling. The default is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IncludeWeekend)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               IncludeWeekend="False"
               HighlightWeekends="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.IncludeWeekend = false;
gantt.HighlightWeekends = true;

{% endhighlight %}
{% endtabs %}

To change the color of the highlighted days, set the [NonWorkingDayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_NonWorkingDayBackground) property of [TimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TimelineSettings).

## Output

![MAUI Gantt weekends](images/maui-gantt-weekends.png)

## Holidays

The [Holidays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Holidays) property holds a collection of [GanttHoliday](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html) objects. A holiday is never a working day. Each holiday has the following properties:

* `From` is the first day of the holiday.
* `To` is the last day of the holiday. When you do not set it, the holiday lasts one day. The time part of the date is ignored.
* `Label` is the text shown for the holiday in the timeline.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Holidays)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               TaskMode="Auto">
    <gantt:SfGantt.Holidays>
        <gantt:GanttHoliday From="2021-02-19" To="2021-02-19" Label="Presidents Day" />
        <gantt:GanttHoliday From="2021-04-15" To="2021-04-17" Label="Spring break" />
    </gantt:SfGantt.Holidays>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.Holidays = new ObservableCollection<GanttHoliday>
{
    new GanttHoliday { From = new DateTime(2021, 2, 19), To = new DateTime(2021, 2, 19), Label = "Presidents Day" },
    new GanttHoliday { From = new DateTime(2021, 4, 15), To = new DateTime(2021, 4, 17), Label = "Spring break" }
};

{% endhighlight %}
{% endtabs %}

The [ShowHolidays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ShowHolidays) property shows or hides the holidays in the timeline. The default is `true`. The [HolidayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayBackground) and [HolidayLabelTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayLabelTextColor) properties of `TimelineSettings` change the colors.

## Output

![MAUI Gantt holidays](images/maui-gantt-holidays.png)

## See also

* [Dependencies](https://help.syncfusion.com/gantt-sdk/maui/gantt/dependencies)
* [Timeline](https://help.syncfusion.com/gantt-sdk/maui/gantt/timeline)
