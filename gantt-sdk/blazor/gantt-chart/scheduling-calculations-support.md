---
layout: post
title: Scheduling Calculations Support in Blazor Gantt Chart | Syncfusion
description: Learn how to configure HoursPerDay, DaysPerWeek, and DaysPerMonth in Syncfusion Blazor Gantt Chart to control task duration and work calculations.
keywords: blazor gantt hoursperday, daysperweek, dayspermonth, scheduling calculations, duration unit, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/scheduling-calculations-support
platform: gantt-sdk
control: Scheduling Calculations Support - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Scheduling Calculations Support in Blazor Gantt Chart

The Blazor Gantt Chart provides `HoursPerDay`, `DaysPerWeek`, and `DaysPerMonth` properties to control how task durations and work values are calculated across hours, days, weeks, and months.

## Configure hours per day for task durations

The `HoursPerDay` property defines the number of working hours that represent one day when calculating task durations and converting between work and duration.

> The default value of `HoursPerDay` is `8`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt

<SfGantt DataSource="@TaskCollection"
         Height="450px"
         Width="100%"
         HoursPerDay="10"
         TreeColumnIndex="1"
         ProjectStartDate="@(new DateTime(2026, 1, 1))"
         ProjectEndDate="@(new DateTime(2026, 2, 28))">
    <GanttTaskFields Id="TaskId"
                     Name="TaskName"
                     StartDate="StartDate"
                     Duration="Duration"
                     Progress="Progress"
                     ParentID="ParentID">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="TaskId" HeaderText="ID" Width="80"></GanttColumn>
        <GanttColumn Field="TaskName" HeaderText="Task Name" Width="250"></GanttColumn>
        <GanttColumn Field="StartDate" HeaderText="Start Date"></GanttColumn>
        <GanttColumn Field="Duration" HeaderText="Duration"></GanttColumn>
        <GanttColumn Field="Progress" HeaderText="Progress"></GanttColumn>
    </GanttColumns>
</SfGantt>

@code {
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    protected override void OnInitialized()
    {
        TaskCollection = GetTaskCollection();
    }

    private static List<TaskData> GetTaskCollection()
    {
        List<TaskData> Tasks = new List<TaskData>()
        {
            new TaskData() { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 01, 05), },
            new TaskData() { TaskId = 2, TaskName = "Identify Site location", StartDate = new DateTime(2026, 01, 05), Duration = "2", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2026, 01, 05), Duration = "4", Progress = 40, ParentID = 1, },
            new TaskData() { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2026, 01, 05), Duration = "1", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2026, 01, 07), },
            new TaskData() { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 30, ParentID = 5, },
            new TaskData() { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 40, ParentID = 5, },
            new TaskData() { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2026, 01, 07), Duration = "2", Progress = 30, ParentID = 5, }
        };

        return Tasks;
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public string Duration { get; set; } = string.Empty;
        public int Progress { get; set; }
        public int? ParentID { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/TODO-scheduling-hours-per-day?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Configure days per week for task durations

The `DaysPerWeek` property defines the number of working days that represent one week when calculating week-based task durations.

> The default value of `DaysPerWeek` is `5`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt

<SfGantt DataSource="@TaskCollection"
         Height="450px"
         Width="100%"
         DaysPerWeek="6"
         TreeColumnIndex="1"
         WorkWeek="@workWeek"
         IncludeWeekend="false"
         ProjectStartDate="@(new DateTime(2026, 1, 1))"
         ProjectEndDate="@(new DateTime(2026, 2, 28))">
    <GanttTaskFields Id="TaskId"
                     Name="TaskName"
                     StartDate="StartDate"
                     Duration="Duration"
                     Progress="Progress"
                     ParentID="ParentID">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="TaskId" HeaderText="ID" Width="80"></GanttColumn>
        <GanttColumn Field="TaskName" HeaderText="Task Name" Width="250"></GanttColumn>
        <GanttColumn Field="StartDate" HeaderText="Start Date"></GanttColumn>
        <GanttColumn Field="Duration" HeaderText="Duration"></GanttColumn>
        <GanttColumn Field="Progress" HeaderText="Progress"></GanttColumn>
    </GanttColumns>
</SfGantt>

@code {
    private string[] workWeek = new string[] { "Monday", "Tuesday", "Wednesday", "Thursday", "Friday" };
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    protected override void OnInitialized()
    {
        TaskCollection = GetTaskCollection();
    }

    private static List<TaskData> GetTaskCollection()
    {
        List<TaskData> Tasks = new List<TaskData>()
        {
            new TaskData() { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 01, 05), },
            new TaskData() { TaskId = 2, TaskName = "Identify Site location", StartDate = new DateTime(2026, 01, 05), Duration = "2", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2026, 01, 05), Duration = "4", Progress = 40, ParentID = 1, },
            new TaskData() { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2026, 01, 05), Duration = "1", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2026, 01, 07), },
            new TaskData() { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 30, ParentID = 5, },
            new TaskData() { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 40, ParentID = 5, },
            new TaskData() { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2026, 01, 07), Duration = "2", Progress = 30, ParentID = 5, }
        };

        return Tasks;
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public string Duration { get; set; } = string.Empty;
        public int Progress { get; set; }
        public int? ParentID { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/TODO-scheduling-days-per-week?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Configure days per month for task durations

The `DaysPerMonth` property defines the number of working days that represent one month when calculating month-based task durations.

> The default value of `DaysPerMonth` is `20`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt

<SfGantt DataSource="@TaskCollection"
         Height="450px"
         Width="100%"
         DaysPerMonth="22"
         TreeColumnIndex="1"
         WorkWeek="@workWeek"
         IncludeWeekend="false"
         ProjectStartDate="@(new DateTime(2026, 1, 1))"
         ProjectEndDate="@(new DateTime(2026, 2, 28))">
    <GanttTaskFields Id="TaskId"
                     Name="TaskName"
                     StartDate="StartDate"
                     Duration="Duration"
                     Progress="Progress"
                     ParentID="ParentID">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="TaskId" HeaderText="ID" Width="80"></GanttColumn>
        <GanttColumn Field="TaskName" HeaderText="Task Name" Width="250"></GanttColumn>
        <GanttColumn Field="StartDate" HeaderText="Start Date"></GanttColumn>
        <GanttColumn Field="Duration" HeaderText="Duration"></GanttColumn>
        <GanttColumn Field="Progress" HeaderText="Progress"></GanttColumn>
    </GanttColumns>
</SfGantt>

@code {
    private string[] workWeek = new string[] { "Monday", "Tuesday", "Wednesday", "Thursday", "Friday" };
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    protected override void OnInitialized()
    {
        TaskCollection = GetTaskCollection();
    }

    private static List<TaskData> GetTaskCollection()
    {
        List<TaskData> Tasks = new List<TaskData>()
        {
            new TaskData() { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 01, 05), },
            new TaskData() { TaskId = 2, TaskName = "Identify Site location", StartDate = new DateTime(2026, 01, 05), Duration = "2", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2026, 01, 05), Duration = "4", Progress = 40, ParentID = 1, },
            new TaskData() { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2026, 01, 05), Duration = "1", Progress = 30, ParentID = 1, },
            new TaskData() { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2026, 01, 07), },
            new TaskData() { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 30, ParentID = 5, },
            new TaskData() { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2026, 01, 07), Duration = "3", Progress = 40, ParentID = 5, },
            new TaskData() { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2026, 01, 07), Duration = "2", Progress = 30, ParentID = 5, }
        };

        return Tasks;
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public string Duration { get; set; } = string.Empty;
        public int Progress { get; set; }
        public int? ParentID { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/TODO-scheduling-days-per-month?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

> **Note**: The `HoursPerDay`, `DaysPerWeek`, and `DaysPerMonth` properties customize scheduling calculations in the Gantt Chart. When these properties are configured, task scheduling calculations are performed using the specified values. If these properties are not defined, the Gantt Chart performs scheduling calculations using its default settings.
