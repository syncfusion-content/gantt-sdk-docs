---
layout: post
title: Aggregate Columns in Blazor Gantt Chart | Syncfusion
description: Configure built-in and custom footer aggregates in the Syncfusion Blazor Gantt Chart, format results, and filter custom totals with a category dropdown.
keywords: blazor gantt aggregate columns, footer aggregate, custom aggregate, aggregate dropdown, sum, average, min, max, count
canonical: https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/aggregate-column
platform: gantt-sdk
control: Aggregate - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Aggregate Columns in Blazor Gantt Chart

The Blazor Gantt Chart displays aggregate values in footer cells. Configure aggregates with `<GanttAggregates>`, `<GanttAggregate>`, `<GanttAggregateColumns>`, and `<GanttAggregateColumn>`. Each `<GanttAggregateColumn>` requires `Field` and `Type` values.

Use `<FooterTemplate>` to customize the aggregate value displayed in a footer cell.

## Supported aggregate types

The `GanttAggregateType` enum supports these built-in types and `Custom`:

- `Sum`
- `Average`
- `Min`
- `Max`
- `Count`
- `TrueCount`
- `FalseCount`
- `Custom` — runs custom aggregation logic through the `CustomAggregate` callback.

Choose `Custom` when a built-in type does not meet the aggregation requirement. The first example demonstrates each built-in type in a separate column; a custom aggregate example follows.

## Configure built-in footer aggregates

Each aggregate column in this example uses a different built-in type. Inside `<FooterTemplate>`, cast the template context to `AggregateTemplateContext` and display the property matching the configured type, such as `Sum` for `GanttAggregateType.Sum`.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.Gantt
@using Syncfusion.Blazor.Grids

<SfGantt TValue="TaskData" DataSource="@TaskCollection" Height="450px" Width="100%" TreeColumnIndex="1"
         ProjectStartDate="@ProjectStartDate" ProjectEndDate="@ProjectEndDate">
    <GanttTaskFields Id="Id" Name="Name" StartDate="StartDate" EndDate="EndDate" Duration="Duration"
                     Progress="Progress" ParentID="ParentId"></GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="Id" HeaderText="ID" Width="100"></GanttColumn>
        <GanttColumn Field="Name" HeaderText="Task Name" Width="220"></GanttColumn>
        <GanttColumn Field="UnitPrice" HeaderText="Unit Price" Width="180" Format="C2"></GanttColumn>
        <GanttColumn Field="Sales" HeaderText="Sales" Width="180" Format="C0"></GanttColumn>
        <GanttColumn Field="Profit" HeaderText="Profit" Width="180" Format="C0"></GanttColumn>
        <GanttColumn Field="Units" HeaderText="Units" Width="150"></GanttColumn>
        <GanttColumn Field="IsCompleted" HeaderText="Completed" Width="160"></GanttColumn>
        <GanttColumn Field="IsApproved" HeaderText="Approved" Width="160"></GanttColumn>
    </GanttColumns>
    <GanttAggregates>
        <GanttAggregate>
            <GanttAggregateColumns>
                <GanttAggregateColumn Field="Sales" Type="GanttAggregateType.Sum" Format="C0">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>Sum: @aggregateContext.Sum</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="UnitPrice" Type="GanttAggregateType.Average" Format="C2">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>Average: @aggregateContext.Average</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="Units" Type="GanttAggregateType.Max">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>Maximum: @aggregateContext.Max</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="Profit" Type="GanttAggregateType.Min" Format="C0">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>Minimum: @aggregateContext.Min</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="Name" Type="GanttAggregateType.Count">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>Count: @aggregateContext.Count</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="IsCompleted" Type="GanttAggregateType.TrueCount">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>True: @aggregateContext.TrueCount</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="IsApproved" Type="GanttAggregateType.FalseCount">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>False: @aggregateContext.FalseCount</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
            </GanttAggregateColumns>
        </GanttAggregate>
    </GanttAggregates>
    <GanttSplitterSettings Position="75%"></GanttSplitterSettings>
</SfGantt>

@code {
    private DateTime ProjectStartDate { get; set; } = new DateTime(2026, 1, 1);
    private DateTime ProjectEndDate { get; set; } = new DateTime(2026, 1, 31);

    private List<TaskData> TaskCollection { get; set; } = new List<TaskData>
    {
        new TaskData { Id = 1, Name = "North America", StartDate = new DateTime(2026, 1, 5), EndDate = new DateTime(2026, 1, 17), Duration = 12, Progress = 0, ParentId = null, UnitPrice = 4.00, Sales = 0, Profit = 0, Units = 0, IsCompleted = false, IsApproved = false },
        new TaskData { Id = 2, Name = "Latte", StartDate = new DateTime(2026, 1, 5), EndDate = new DateTime(2026, 1, 8), Duration = 3, Progress = 100, ParentId = 1, UnitPrice = 3.50, Sales = 3485, Profit = 980, Units = 820, IsCompleted = true, IsApproved = true },
        new TaskData { Id = 3, Name = "Espresso", StartDate = new DateTime(2026, 1, 8), EndDate = new DateTime(2026, 1, 11), Duration = 3, Progress = 100, ParentId = 1, UnitPrice = 4.00, Sales = 2240, Profit = 620, Units = 640, IsCompleted = true, IsApproved = false },
        new TaskData { Id = 4, Name = "Cappuccino", StartDate = new DateTime(2026, 1, 11), EndDate = new DateTime(2026, 1, 14), Duration = 3, Progress = 100, ParentId = 1, UnitPrice = 4.50, Sales = 2840, Profit = 760, Units = 710, IsCompleted = true, IsApproved = true },
        new TaskData { Id = 5, Name = "Mocha", StartDate = new DateTime(2026, 1, 14), EndDate = new DateTime(2026, 1, 17), Duration = 3, Progress = 100, ParentId = 1, UnitPrice = 4.00, Sales = 2052, Profit = 500, Units = 540, IsCompleted = false, IsApproved = true },
        new TaskData { Id = 6, Name = "Europe", StartDate = new DateTime(2026, 1, 19), EndDate = new DateTime(2026, 1, 31), Duration = 12, Progress = 0, ParentId = null, UnitPrice = 5.00, Sales = 0, Profit = 0, Units = 0, IsCompleted = false, IsApproved = false },
        new TaskData { Id = 7, Name = "Americano", StartDate = new DateTime(2026, 1, 19), EndDate = new DateTime(2026, 1, 22), Duration = 3, Progress = 100, ParentId = 6, UnitPrice = 4.50, Sales = 1920, Profit = 480, Units = 600, IsCompleted = true, IsApproved = false },
        new TaskData { Id = 8, Name = "Cortado", StartDate = new DateTime(2026, 1, 22), EndDate = new DateTime(2026, 1, 25), Duration = 3, Progress = 100, ParentId = 6, UnitPrice = 5.00, Sales = 1488, Profit = 360, Units = 480, IsCompleted = true, IsApproved = true },
        new TaskData { Id = 9, Name = "Iced Latte", StartDate = new DateTime(2026, 1, 25), EndDate = new DateTime(2026, 1, 28), Duration = 3, Progress = 100, ParentId = 6, UnitPrice = 5.50, Sales = 1836, Profit = 420, Units = 510, IsCompleted = false, IsApproved = false },
        new TaskData { Id = 10, Name = "Flat White", StartDate = new DateTime(2026, 1, 28), EndDate = new DateTime(2026, 1, 31), Duration = 3, Progress = 100, ParentId = 6, UnitPrice = 5.00, Sales = 2090, Profit = 510, Units = 630, IsCompleted = true, IsApproved = true }
    };

    private class TaskData
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int Duration { get; set; }
        public double Progress { get; set; }
        public int? ParentId { get; set; }
        public double UnitPrice { get; set; }
        public double Sales { get; set; }
        public double Profit { get; set; }
        public int Units { get; set; }
        public bool IsCompleted { get; set; }
        public bool IsApproved { get; set; }
    }
}

{% endhighlight %}
{% endtabs %}

> Read aggregate results inside `<FooterTemplate>` from the corresponding property on `Syncfusion.Blazor.Grids.AggregateTemplateContext`. For example, `GanttAggregateType.Sum` uses the `Sum` property.

The project date range spans the January task dates. `StartDate`, `EndDate`, and `Duration` are mapped for task scheduling, although `Duration` is not displayed as a grid column. Root tasks have `ParentId = null`. Parent tasks have zero `Sales` and `Profit`, so the `Sales` sum equals the sum of child-task sales and the minimum `Profit` is zero.

## Create a custom aggregate with a footer dropdown

The footer dropdown selects a shipment category. The `CustomAggregate` callback filters the supplied records by `ShipmentCategory` and sums the matching `TotalPrice` values.

{% tabs %}
{% highlight razor tabtitle="Home.razor" %}

@using Syncfusion.Blazor.DropDowns
@using Syncfusion.Blazor.Gantt
@using Syncfusion.Blazor.Grids

<SfGantt TValue="ShipmentData" DataSource="@TaskCollection" Height="450px" Width="100%" TreeColumnIndex="1"
         ProjectStartDate="@ProjectStartDate" ProjectEndDate="@ProjectEndDate">
    <GanttTaskFields Id="Id" Name="Name" StartDate="OrderDate" EndDate="ShippedDate"
                     Duration="Duration" Progress="Progress" ParentID="ParentId"></GanttTaskFields>
    <GanttColumns>
        <GanttColumn Field="Id" HeaderText="ID" Width="90"></GanttColumn>
        <GanttColumn Field="Name" HeaderText="Order or product" Width="220"></GanttColumn>
        <GanttColumn Field="ShipmentCategory" HeaderText="Category" Width="170"></GanttColumn>
        <GanttColumn Field="OrderDate" HeaderText="Order date" Format="d" Width="150"></GanttColumn>
        <GanttColumn Field="ShippedDate" HeaderText="Shipped date" Format="d" Width="150"></GanttColumn>
        <GanttColumn Field="TotalPrice" HeaderText="Total price" Format="C2" Width="160"></GanttColumn>
    </GanttColumns>
    <GanttAggregates>
        <GanttAggregate>
            <GanttAggregateColumns>
                <GanttAggregateColumn Field="ShipmentCategory" Type="GanttAggregateType.Count">
                    <FooterTemplate>
                        <SfDropDownList TValue="string" TItem="string" DataSource="@Categories"
                                        @bind-Value="SelectedCategory" Width="150px"></SfDropDownList>
                    </FooterTemplate>
                </GanttAggregateColumn>
                <GanttAggregateColumn Field="TotalPrice" Type="GanttAggregateType.Custom"
                                      CustomAggregate="@(CalculateCategoryTotal)" Format="C2">
                    <FooterTemplate>
                        @{
                            var aggregateContext = (AggregateTemplateContext)context;
                        }
                        <div>@SelectedCategory total: @($"{aggregateContext.Custom:C2}")</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
            </GanttAggregateColumns>
        </GanttAggregate>
    </GanttAggregates>
    <GanttSplitterSettings Position="75%"></GanttSplitterSettings>
</SfGantt>

@code {
    private DateTime ProjectStartDate { get; set; } = new DateTime(2027, 1, 1);
    private DateTime ProjectEndDate { get; set; } = new DateTime(2027, 2, 9);
    private string SelectedCategory { get; set; } = "Seafood";
    private List<string> Categories { get; } = new List<string> { "Seafood", "Dairy", "Edible" };

    private List<ShipmentData> TaskCollection { get; set; } = new List<ShipmentData>
    {
        new ShipmentData { Id = 1, Name = "Order 1", OrderDate = new DateTime(2027, 1, 4), ShippedDate = new DateTime(2027, 1, 19), Duration = 12, Progress = 0, ParentId = null },
        new ShipmentData { Id = 2, Name = "Mackerel", ShipmentCategory = "Seafood", OrderDate = new DateTime(2027, 1, 4), ShippedDate = new DateTime(2027, 1, 7), Duration = 3, Progress = 100, ParentId = 1, TotalPrice = 300 },
        new ShipmentData { Id = 3, Name = "Herrings", ShipmentCategory = "Seafood", OrderDate = new DateTime(2027, 1, 8), ShippedDate = new DateTime(2027, 1, 11), Duration = 3, Progress = 100, ParentId = 1, TotalPrice = 308 },
        new ShipmentData { Id = 4, Name = "Preserved olives", ShipmentCategory = "Edible", OrderDate = new DateTime(2027, 1, 12), ShippedDate = new DateTime(2027, 1, 15), Duration = 3, Progress = 100, ParentId = 1, TotalPrice = 198 },
        new ShipmentData { Id = 5, Name = "Sweet corn", ShipmentCategory = "Edible", OrderDate = new DateTime(2027, 1, 16), ShippedDate = new DateTime(2027, 1, 19), Duration = 3, Progress = 100, ParentId = 1, TotalPrice = 189 },
        new ShipmentData { Id = 6, Name = "Order 2", OrderDate = new DateTime(2027, 1, 20), ShippedDate = new DateTime(2027, 2, 4), Duration = 12, Progress = 0, ParentId = null },
        new ShipmentData { Id = 7, Name = "Tilapias", ShipmentCategory = "Seafood", OrderDate = new DateTime(2027, 1, 20), ShippedDate = new DateTime(2027, 1, 23), Duration = 3, Progress = 100, ParentId = 6, TotalPrice = 360 },
        new ShipmentData { Id = 8, Name = "White shrimp", ShipmentCategory = "Seafood", OrderDate = new DateTime(2027, 1, 24), ShippedDate = new DateTime(2027, 1, 27), Duration = 3, Progress = 100, ParentId = 6, TotalPrice = 210 },
        new ShipmentData { Id = 9, Name = "Fresh cheese", ShipmentCategory = "Dairy", OrderDate = new DateTime(2027, 1, 28), ShippedDate = new DateTime(2027, 1, 31), Duration = 3, Progress = 100, ParentId = 6, TotalPrice = 312 },
        new ShipmentData { Id = 10, Name = "Blue veined cheese", ShipmentCategory = "Dairy", OrderDate = new DateTime(2027, 2, 1), ShippedDate = new DateTime(2027, 2, 4), Duration = 3, Progress = 100, ParentId = 6, TotalPrice = 435 }
    };

    private object CalculateCategoryTotal(IEnumerable<object> records)
    {
        return records.OfType<ShipmentData>()
            .Where(item => item.ShipmentCategory == SelectedCategory)
            .Sum(item => item.TotalPrice);
    }

    private class ShipmentData
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string ShipmentCategory { get; set; } = string.Empty;
        public DateTime OrderDate { get; set; }
        public DateTime ShippedDate { get; set; }
        public int Duration { get; set; }
        public double Progress { get; set; }
        public int? ParentId { get; set; }
        public decimal TotalPrice { get; set; }
    }
}


{% endhighlight %}
{% endtabs %}

With `Seafood` selected, the custom aggregate returns the total price for the four seafood shipments. Changing the dropdown recalculates the total for the selected category.

## Format aggregate values

Set `Format` on `<GanttAggregateColumn>` to apply a standard or custom .NET format string. When a custom `<FooterTemplate>` renders the result, format the value in the template as well.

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
                <GanttAggregateColumn Field="Duration" Type="@(GanttAggregateType.Sum)" Format="N0">
                    <FooterTemplate>
                        @{
                            var sumValue = (context as AggregateTemplateContext);
                        }
                        <div>Total duration: @($"{sumValue?.Sum:N0}")</div>
                    </FooterTemplate>
                </GanttAggregateColumn>
            </GanttAggregateColumns>
        </GanttAggregate>
    </GanttAggregates>
    <GanttSplitterSettings Position="75%"></GanttSplitterSettings>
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

## Limitations

 - With paging enabled through `SfDataManager`, footer aggregates are calculated for the current page by default. Configure a compatible adaptor to calculate aggregates across the full data source.
 - PDF export is not supported for custom aggregate columns.

## See also

- [Accessibility in Blazor Gantt Chart](https://help.syncfusion.com/gantt-sdk/blazor/gantt-chart/accessibility)
- [Blazor Gantt Chart Feature Tour](https://www.syncfusion.com/gantt-sdk/blazor-gantt-chart)
- [Blazor Gantt Chart Example](https://blazor.syncfusion.com/demos/gantt-chart/default-functionalities?theme=fluent2)