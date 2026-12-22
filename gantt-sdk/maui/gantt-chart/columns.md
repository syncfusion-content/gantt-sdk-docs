---
layout: post
title: Columns in .NET MAUI Gantt | Syncfusion
description: Learn how to auto-generate, customize, hide, resize, reorder and freeze the grid columns of the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Columns in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control shows its tasks in a grid on the left and a timeline chart on the right. The grid columns are defined by the [Columns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Columns) collection, which holds [GanttColumn](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttColumn.html) objects. `GanttColumn` inherits from the TreeGrid column class, so it supports the same column properties.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Auto-generated columns

The Gantt generates grid columns from the properties defined in the task class. The [AutoGenerateColumnsMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoGenerateColumnsMode) property controls how this happens. The default value is `Reset`.


| Mode | Description |
| --- | --- |
| <code>None</code> | Displays only columns present in the <code>Columns</code> collection. |
| <code>Reset</code> | Retains configured columns and generates columns for the remaining properties of the data source. This is the default value. |
| <code>ResetAll</code> | Clears all columns, including configured columns, when the data source changes, then regenerates them from the new data source. |
| <code>RetainOld</code> | Generates columns for all properties when no columns are defined. Otherwise, existing columns are retained and no additional columns are generated. |
| <code>SmartReset</code> | Retains configured columns and columns whose <code>MappingName</code> matches a property of the new data source. Columns for newly introduced properties are generated. |

The values come from the `AutoGenerateColumnsMode` enumeration of the Syncfusion® .NET MAUI TreeGrid.

## Custom columns

To display a specific set of columns, set `AutoGenerateColumnsMode` to `None` and add a `GanttColumn` for each required property. Set [MappingName](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_MappingName) to the name of the task property displayed in the column.

### Steps

1. Set `AutoGenerateColumnsMode` to `None`.
2. Add a `GanttColumn` to `SfGantt.Columns` for each required property.
3. Set `MappingName` and `HeaderText` on each column.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               AutoGenerateColumnsMode="None">
    <gantt:SfGantt.Columns>
        <gantt:GanttColumn MappingName="Id" HeaderText="ID" Width="60" />
        <gantt:GanttColumn MappingName="Name" HeaderText="Task Name" MinimumWidth="150" ColumnWidthMode="Fill" />
        <gantt:GanttColumn MappingName="StartDate" HeaderText="Start Date" Format="MM/dd/yyyy" Width="110" />
        <gantt:GanttColumn MappingName="EndDate" HeaderText="End Date" Format="MM/dd/yyyy" Width="110" />
        <gantt:GanttColumn MappingName="Progress" HeaderText="Progress" Width="85" />
    </gantt:SfGantt.Columns>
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
gantt.AutoGenerateColumnsMode = AutoGenerateColumnsMode.None;

gantt.Columns.Add(new GanttColumn { MappingName = "Id", HeaderText = "ID", Width = 60 });
gantt.Columns.Add(new GanttColumn { MappingName = "Name", HeaderText = "Task Name", MinimumWidth = 150, ColumnWidthMode = TreeGridColumnWidthMode.Fill });
gantt.Columns.Add(new GanttColumn { MappingName = "StartDate", HeaderText = "Start Date", Format = "MM/dd/yyyy", Width = 110 });
gantt.Columns.Add(new GanttColumn { MappingName = "EndDate", HeaderText = "End Date", Format = "MM/dd/yyyy", Width = 110 });
gantt.Columns.Add(new GanttColumn { MappingName = "Progress", HeaderText = "Progress", Width = 85 });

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
gantt.DataSource = new GanttViewModel().Tasks;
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

![MAUI Gantt custom columns](images/maui-gantt-custom-columns.png)

N> The `AutoGenerateColumnsMode` and `TreeGridColumnWidthMode` enumerations are part of the Syncfusion® .NET MAUI TreeGrid. Include `using Syncfusion.Maui.TreeGrid;` in the C# file to access them. The `Columns` collection defines the displayed columns but does not track reordering by dragging.

## Hiding a column

Set the [Visible](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_Visible) property of a column to `false` to hide it. Changes to a column property take effect without refreshing the Gantt.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:GanttColumn MappingName="Progress" HeaderText="Progress" Visible="False" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.Columns[4].Visible = false;

{% endhighlight %}
{% endtabs %}

## Column width

Set the [Width](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_Width) property for a fixed width. To size a column from its content or to share the remaining space, use [ColumnWidthMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_ColumnWidthMode) together with [MinimumWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_MinimumWidth) and [MaximumWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_MaximumWidth).

N> `ColumnWidthMode` does not take effect when the column `Width` is set explicitly.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:GanttColumn MappingName="Name" HeaderText="Task Name" MinimumWidth="150" ColumnWidthMode="Fill" />
<gantt:GanttColumn MappingName="Id" HeaderText="ID" Width="60" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.Columns.Add(new GanttColumn { MappingName = "Name", HeaderText = "Task Name", MinimumWidth = 150, ColumnWidthMode = TreeGridColumnWidthMode.Fill });
gantt.Columns.Add(new GanttColumn { MappingName = "Id", HeaderText = "ID", Width = 60 });

{% endhighlight %}
{% endtabs %}

## Resizing columns

Setting [AllowResizing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowResizing) to `true` enables column resizing by dragging the edge of its header. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               AllowResizing="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.AllowResizing = true;

{% endhighlight %}
{% endtabs %}

## Reordering columns

Setting [AllowReordering](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowReordering) to `true` enables column reordering by dragging a header. The default value is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               AllowReordering="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.AllowReordering = true;

{% endhighlight %}
{% endtabs %}

## Freezing columns

Set [FrozenColumns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_FrozenColumns) to the number of columns to keep fixed on the left edge of the grid while the remaining columns scroll horizontally. The default value is `0`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               FrozenColumns="1" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.FrozenColumns = 1;

{% endhighlight %}
{% endtabs %}

## See Also

* [Task Mapping](/gantt-sdk/maui/gantt-chart/task-mapping) explains how task properties are mapped to Gantt fields.
* [Editing](/gantt-sdk/maui/gantt-chart/editing) explains how to edit the values shown in the columns.
