---
layout: post
title: Serial Number Generation in Blazor Gantt Chart | Syncfusion
description: Learn how to display automatically generated serial numbers for task rows in the Syncfusion Blazor Gantt Chart.
keywords: blazor gantt serial number, enable serial number, row numbering, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/serial-number-generation
platform: gantt-sdk
control: Serial Number Generation - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Serial Number Generation in Blazor Gantt Chart

Serial Number Generation displays an automatically generated sequential number for each task row in the Blazor Gantt Chart. This feature displays sequential identifiers for task records across hierarchical schedules independently of the underlying data source IDs.

## Enable serial number generation

Set `EnableSerialNumber` to **true** on `<SfGantt>` to enable automatic serial number generation.

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@using Syncfusion.Blazor.Gantt
@using Syncfusion.Blazor.Grids

<SfGantt @ref="GanttChart"
         ID="Gantt"
         DataSource="@TaskCollection"
         Height="450px"
         Width="100%"
         AllowSorting="true"
         AllowFiltering="true"
         AllowReordering="true"
         AllowResizing="true"
         AllowSelection="true"
         EnableRowVirtualization="false"
         EnableTimelineVirtualization="false"
         EnableSerialNumber="true"
         TreeColumnIndex="2"
         ProjectStartDate="@(new DateTime(2024, 02, 26))"
         ProjectEndDate="@(new DateTime(2024, 04, 15))"
         ScrollToTaskbarOnClick="true"
         Toolbar="@(new List<string>(){ "Add", "Edit", "Delete", "Update", "Cancel", "ExpandAll", "CollapseAll", "Indent", "Outdent", "Search", "ZoomIn", "ZoomOut", "ZoomToFit" })">
    <GanttTaskFields Id="TaskId"
                     Name="TaskName"
                     StartDate="StartDate"
                     EndDate="EndDate"
                     Duration="Duration"
                     Progress="Progress"
                     Dependency="Predecessor"
                     ParentID="ParentId"
                     Notes="Notes">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="SerialNumber" HeaderText="S.No" Width="100" IsFrozen="true"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.TaskId)" HeaderText="ID" Width="80"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.TaskName)" HeaderText="Name" Width="250"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.StartDate)" HeaderText="Start Date" Width="120"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.EndDate)" HeaderText="End Date" Width="120"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.Duration)" HeaderText="Duration" Width="100"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.Progress)" HeaderText="Progress" Width="100"></GanttColumn>
        <GanttColumn Field="@nameof(GanttTask.Predecessor)" HeaderText="Predecessor" Width="120"></GanttColumn>
    </GanttColumns>
    <GanttEditSettings AllowAdding="true" AllowEditing="true" AllowDeleting="true" AllowTaskbarEditing="true" ShowDeleteConfirmDialog="true" />
    <GanttLabelSettings LeftLabel="TaskName" TValue="GanttTask" />
</SfGantt>

@code {
    public SfGantt<GanttTask>? GanttChart;
    public List<GanttTask> TaskCollection { get; set; } = new List<GanttTask>();

    protected override void OnInitialized()
    {
        TaskCollection = GetTaskCollection();
    }
}

{% endhighlight %}
{% highlight c# tabtitle="DataModel.cs" %}

public class GanttTask
{
    public int TaskId { get; set; }
    public string TaskName { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public string Duration { get; set; } = string.Empty;
    public int Progress { get; set; }
    public string Predecessor { get; set; } = string.Empty;
    public int? ParentId { get; set; }
    public string Notes { get; set; } = string.Empty;
}

public static List<GanttTask> GetTaskCollection()
{
    return new List<GanttTask>()
    {
        new GanttTask() { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2024, 02, 26), EndDate = new DateTime(2024, 03, 01) },
        new GanttTask() { TaskId = 2, TaskName = "Identify site location", StartDate = new DateTime(2024, 02, 26), Duration = "3", Progress = 30, ParentId = 1 },
        new GanttTask() { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2024, 02, 26), Duration = "4", Progress = 40, ParentId = 1 },
        new GanttTask() { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2024, 02, 26), Duration = "4", Predecessor = "3", Progress = 30, ParentId = 1 },
        new GanttTask() { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2024, 02, 29), EndDate = new DateTime(2024, 03, 04) },
        new GanttTask() { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2024, 02, 29), Duration = "3", Progress = 30, ParentId = 5 },
        new GanttTask() { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2024, 02, 29), Duration = "3", Progress = 40, ParentId = 5 },
        new GanttTask() { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2024, 02, 29), Duration = "2", Predecessor = "7", Progress = 30, ParentId = 5 }
    };
}

{% endhighlight %}
{% endtabs %}

## APIs

| Property | Type | Description | Default Value |
| :--- | :--- | :--- | :--- |
| `EnableSerialNumber` | `bool` | Enables automatic serial number generation for Gantt task rows. | `false` |

## Limitations

The Serial Number column does not support filtering and sorting operations.
