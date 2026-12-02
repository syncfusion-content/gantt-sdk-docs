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
{% endtabs %}

## Output

![MAUI Gantt scheduling mode](images/scheduling/gantt-scheduling-mode.png)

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
    <gantt:SfGantt DataSource="{Binding Tasks}">
        <gantt:SfGantt.WorkWeek>
            <x:Array Type="{x:Type sys:DayOfWeek}">
                <sys:DayOfWeek>Monday</sys:DayOfWeek>
                <sys:DayOfWeek>Tuesday</sys:DayOfWeek>
                <sys:DayOfWeek>Wednesday</sys:DayOfWeek>
                <sys:DayOfWeek>Thursday</sys:DayOfWeek>
                <sys:DayOfWeek>Friday</sys:DayOfWeek>
                <sys:DayOfWeek>Saturday</sys:DayOfWeek>
            </x:Array>
        </gantt:SfGantt.WorkWeek>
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

![MAUI Gantt work week](images/scheduling/gantt-work-week.png)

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

![MAUI Gantt weekends](images/scheduling/gantt-weekends.png)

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
        <gantt:GanttHoliday From="2024-02-19" To="2024-02-19" Label="Presidents Day" />
        <gantt:GanttHoliday From="2024-04-15" To="2024-04-17" Label="Spring break" />
    </gantt:SfGantt.Holidays>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.Holidays = new ObservableCollection<GanttHoliday>
{
    new GanttHoliday { From = new DateTime(2024, 2, 19), To = new DateTime(2024, 2, 19), Label = "Presidents Day" },
    new GanttHoliday { From = new DateTime(2024, 4, 15), To = new DateTime(2024, 4, 17), Label = "Spring break" }
};

{% endhighlight %}
{% endtabs %}

The [ShowHolidays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ShowHolidays) property shows or hides the holidays in the timeline. The default is `true`. The [HolidayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayBackground) and [HolidayLabelTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayLabelTextColor) properties of `TimelineSettings` change the colors.

## Output

![MAUI Gantt holidays](images/scheduling/gantt-holidays.png)

## See also

* [Dependencies](https://help.syncfusion.com/gantt-sdk/maui/gantt/dependencies)
* [Timeline](https://help.syncfusion.com/gantt-sdk/maui/gantt/timeline)
