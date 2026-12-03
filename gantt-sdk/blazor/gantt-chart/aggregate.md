---
layout: post
title: Aggregate in Blazor Gantt Chart | Syncfusion
description: Learn how to configure and display footer aggregates in Syncfusion Blazor Gantt Chart using GanttAggregates and GanttAggregateColumn.
keywords: blazor gantt aggregate, footer aggregate, sum, average, min, max, count, custom aggregate, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/aggregate
platform: gantt-sdk
control: Aggregate - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Aggregate in Blazor Gantt Chart Component

Aggregate values are displayed in the Gantt Chart footer. You can configure them using `<GanttAggregates>`, `<GanttAggregate>`, `<GanttAggregateColumns>`, and `<GanttAggregateColumn>`. The `Field` and `Type` properties are the minimum requirements to define an aggregate column.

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
        TaskCollection = new List<TaskData>
        {
            new TaskData { TaskId = 1, TaskName = "Project Planning", StartDate = new DateTime(2025, 3, 25), EndDate = new DateTime(2025, 4, 4), Duration = 11, Progress = 100, IsCompleted = true, ParentId = null },
            new TaskData { TaskId = 2, TaskName = "Requirements", StartDate = new DateTime(2025, 3, 25), EndDate = new DateTime(2025, 3, 29), Duration = 5, Progress = 100, IsCompleted = true, ParentId = 1 },
            new TaskData { TaskId = 3, TaskName = "Design Phase", StartDate = new DateTime(2025, 3, 30), EndDate = new DateTime(2025, 4, 13), Duration = 15, Progress = 70, IsCompleted = false, ParentId = 1 }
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

> The aggregate values must be accessed inside `<FooterTemplate>` using their corresponding `GanttAggregateType` property on `Syncfusion.Blazor.Grids.AggregateTemplateContext`.

## How to format aggregate value

Format the aggregate result using the `Format` property on `GanttAggregateColumn`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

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
        </GanttAggregateColumns>
    </GanttAggregate>
</GanttAggregates>

{% endhighlight %}
{% endtabs %}

## Custom aggregate

Use `GanttAggregateType.Custom` to compute a custom summary value in your component code and render it inside `<FooterTemplate>`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

<GanttAggregates>
    <GanttAggregate>
        <GanttAggregateColumns>
            <GanttAggregateColumn Field="IsCompleted" Type="@(GanttAggregateType.Custom)" Format="n">
                <FooterTemplate>
                    <div>
                        <p>Completed Count: @CustomAggregateFn()</p>
                    </div>
                </FooterTemplate>
            </GanttAggregateColumn>
        </GanttAggregateColumns>
    </GanttAggregate>
</GanttAggregates>

@code {
    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>();

    public int CustomAggregateFn()
    {
        var trueCount = 0;
        foreach (TaskData sampleData in TaskCollection)
        {
            if (sampleData.IsCompleted)
            {
                trueCount++;
            }
        }
        return trueCount;
    }
}

{% endhighlight %}
{% endtabs %}

## See also

- [Columns in Blazor Gantt Chart](/gantt-sdk/blazor/gantt-chart/columns)
- [Data Binding in Blazor Gantt Chart](/gantt-sdk/blazor/gantt-chart/data-binding)
- [Templates in Blazor Gantt Chart](/gantt-sdk/blazor/gantt-chart/templates)
- [Virtualization in Blazor Gantt Chart](/gantt-sdk/blazor/gantt-chart/virtualization)
