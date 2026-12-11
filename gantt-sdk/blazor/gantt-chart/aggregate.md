---
layout: post
title: Aggregate in Blazor Gantt Chart | Syncfusion
description: Learn how to configure and display footer aggregates in Syncfusion Blazor Gantt Chart using GanttAggregates and GanttAggregateColumn.
keywords: blazor gantt aggregate, footer aggregate, sum, average, min, max, count, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/aggregate
platform: gantt-sdk
control: Aggregate - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Aggregate in Blazor Gantt Chart Component

Aggregate values are displayed in the Gantt Chart footer. It can be configured using `<GanttAggregates>`, `<GanttAggregate>`, `<GanttAggregateColumns>`, and `<GanttAggregateColumn>`. The `Field` and `Type` properties are the minimum requirements to define an aggregate column.

Use `<FooterTemplate>` to render the calculated aggregate value in the footer cell.

## Built-in aggregate types

Specify the aggregate type in the `Type` property of `GanttAggregateColumn` using `GanttAggregateType`.

The built-in aggregate types are:

- `Sum`
- `Average`
- `Min`
- `Max`
- `Count`
- `TrueCount`
- `FalseCount`
- `Custom`

## Footer aggregate

Footer aggregate values are calculated for all rows and displayed in the footer cells. Use `<FooterTemplate>` to render the aggregate value in footer cells.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt

<SfGantt DataSource="@TaskCollection" Height="450px" Width="100%" TreeColumnIndex="1" GridLines="GridLine.Both">
    <GanttTaskFields Id="TaskId" Name="TaskName" StartDate="StartDate" EndDate="EndDate"
                     Duration="Duration" Progress="Progress" ParentID="ParentId">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="TaskId" Width="100"></GanttColumn>
        <GanttColumn Field="TaskName" Width="250"></GanttColumn>
        <GanttColumn Field="Duration" Width="150"></GanttColumn>
        <GanttColumn Field="Progress" Width="150"></GanttColumn>
        <GanttColumn Field="IsCompleted" Width="150"></GanttColumn>
    </GanttColumns>
    <GanttAggregates>
        <GanttAggregate>
            <GanttAggregateColumns>
                <GanttAggregateColumn Field="Duration" Type="@(GanttAggregateType.Sum)" Format="n">
                    <FooterTemplate>
                        @{
                            var sumValue = (context as Syncfusion.Blazor.Grids.AggregateTemplateContext);
                            <div>
                                <p>Sum: @sumValue?.Sum</p>
                            </div>
                        }
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="IsCompleted" Type="@(GanttAggregateType.TrueCount)">
                    <FooterTemplate>
                        @{
                            var trueCount = (context as Syncfusion.Blazor.Grids.AggregateTemplateContext);
                            <div>
                                <p>Completed: @trueCount?.TrueCount</p>
                            </div>
                        }
                    </FooterTemplate>
                </GanttAggregateColumn>
            </GanttAggregateColumns>
        </GanttAggregate>
    </GanttAggregates>
</SfGantt>

@code {
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    protected override void OnInitialized()
    {
        TaskCollection = GetTaskCollection();
    }

    private static List<TaskData> GetTaskCollection()
    {
        return new List<TaskData>
        {
            new TaskData { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 1, 5), EndDate = new DateTime(2026, 1, 16), Duration = 10, Progress = 100, IsCompleted = true, ParentId = null },
            new TaskData { TaskId = 2, TaskName = "Identify Site location", StartDate = new DateTime(2026, 1, 5), Duration = 2, Progress = 30, IsCompleted = true, ParentId = 1 },
            new TaskData { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2026, 1, 5), Duration = 4, Progress = 40, IsCompleted = true, ParentId = 1 },
            new TaskData { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2026, 1, 5), Duration = 1, Progress = 30, IsCompleted = false, ParentId = 1 },
            new TaskData { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2026, 1, 7), EndDate = new DateTime(2026, 1, 16), Duration = 8, Progress = 50, IsCompleted = false, ParentId = null },
            new TaskData { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 30, IsCompleted = true, ParentId = 5 },
            new TaskData { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 40, IsCompleted = false, ParentId = 5 },
            new TaskData { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2026, 1, 7), Duration = 2, Progress = 30, IsCompleted = false, ParentId = 5 }
        };
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int Duration { get; set; }
        public double Progress { get; set; }
        public bool IsCompleted { get; set; }
        public int? ParentId { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/TODO-aggregate-footer?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

> The aggregate values must be accessed inside `<FooterTemplate>` using their corresponding `GanttAggregateType` property on `Syncfusion.Blazor.Grids.AggregateTemplateContext`.

## How to format aggregate value

Format the aggregate result using the `Format` property on `GanttAggregateColumn`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt
@using Syncfusion.Blazor.Grids

<SfGantt DataSource="@TaskCollection" Height="450px" Width="100%" TreeColumnIndex="1">
    <GanttTaskFields Id="TaskId" Name="TaskName" StartDate="StartDate" EndDate="EndDate"
                     Duration="Duration" Progress="Progress" ParentID="ParentId">
    </GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="TaskId" HeaderText="ID" Width="80"></GanttColumn>
        <GanttColumn Field="TaskName" HeaderText="Task Name" Width="250"></GanttColumn>
        <GanttColumn Field="Duration" HeaderText="Duration" Width="120"></GanttColumn>
        <GanttColumn Field="Progress" HeaderText="Progress" Width="120"></GanttColumn>
    </GanttColumns>
    <GanttAggregates>
        <GanttAggregate>
            <GanttAggregateColumns>
                <GanttAggregateColumn Field="Duration" Type="@(GanttAggregateType.Sum)" Format="C2">
                    <FooterTemplate>
                        @{
                            var sumValue = (context as AggregateTemplateContext);
                            <div>
                                <p>Total duration: @sumValue?.Sum</p>
                            </div>
                        }
                    </FooterTemplate>
                </GanttAggregateColumn>
            </GanttAggregateColumns>
        </GanttAggregate>
    </GanttAggregates>
</SfGantt>

@code {
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    protected override void OnInitialized()
    {
        TaskCollection = new List<TaskData>
        {
            new TaskData { TaskId = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 1, 5), EndDate = new DateTime(2026, 1, 16), Duration = 10, Progress = 100, ParentId = null },
            new TaskData { TaskId = 2, TaskName = "Identify Site location", StartDate = new DateTime(2026, 1, 5), Duration = 2, Progress = 30, ParentId = 1 },
            new TaskData { TaskId = 3, TaskName = "Perform soil test", StartDate = new DateTime(2026, 1, 5), Duration = 4, Progress = 40, ParentId = 1 },
            new TaskData { TaskId = 4, TaskName = "Soil test approval", StartDate = new DateTime(2026, 1, 5), Duration = 1, Progress = 30, ParentId = 1 },
            new TaskData { TaskId = 5, TaskName = "Project estimation", StartDate = new DateTime(2026, 1, 7), EndDate = new DateTime(2026, 1, 16), Duration = 8, Progress = 50, ParentId = null },
            new TaskData { TaskId = 6, TaskName = "Develop floor plan for estimation", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 30, ParentId = 5 },
            new TaskData { TaskId = 7, TaskName = "List materials", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 40, ParentId = 5 },
            new TaskData { TaskId = 8, TaskName = "Estimation approval", StartDate = new DateTime(2026, 1, 7), Duration = 2, Progress = 30, ParentId = 5 }
        };
    }

    public class TaskData
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int Duration { get; set; }
        public double Progress { get; set; }
        public int? ParentId { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

{% previewsample "https://blazorplayground.syncfusion.com/embed/TODO-aggregate-format?appbar=false&editor=false&result=true&errorlist=false&theme=fluent2" %}

## Limitations

> By default, Footer Aggregate or total aggregate values are calculated only for the records available on the current page and not for the entire data source. To calculate aggregate values across all records, configure an appropriate adaptor in the `SfDataManager`.
