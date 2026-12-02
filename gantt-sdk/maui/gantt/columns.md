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

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Columns)

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Auto-generated columns

The Gantt creates grid columns for the properties of your task class. The [AutoGenerateColumnsMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoGenerateColumnsMode) property controls how this happens. The default value is `Reset`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoGenerateColumnsMode)

<table>
<tr>
<th>Mode</th>
<th>Description</th>
</tr>
<tr>
<td><code>None</code></td>
<td>Shows only the columns that you add to the <code>Columns</code> collection.</td>
</tr>
<tr>
<td><code>Reset</code></td>
<td>Keeps the columns you define and generates columns for the remaining properties of the data source. This is the default value.</td>
</tr>
<tr>
<td><code>ResetAll</code></td>
<td>Clears all columns, including the ones you defined, when the data source changes and generates them again from the new data source.</td>
</tr>
<tr>
<td><code>RetainOld</code></td>
<td>Generates columns for all properties only when no columns are defined. If columns are defined, they are kept and no others are generated.</td>
</tr>
<tr>
<td><code>SmartReset</code></td>
<td>Keeps the columns you defined and the columns whose <code>MappingName</code> matches a property of the new data source. Columns for newly introduced properties are generated.</td>
</tr>
</table>

The values come from the `AutoGenerateColumnsMode` enumeration of the Syncfusion® .NET MAUI TreeGrid.

## Custom columns

To control exactly which columns are shown, set `AutoGenerateColumnsMode` to `None` and add a `GanttColumn` for each property. Set [MappingName](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_MappingName) to the name of the task property that the column shows.

### Steps

1. Set `AutoGenerateColumnsMode` to `None`.
2. Add a `GanttColumn` to `SfGantt.Columns` for each property to show.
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
{% endtabs %}

## Output

![MAUI Gantt custom columns](images/columns/custom-columns.png)

N> The `AutoGenerateColumnsMode` and `TreeGridColumnWidthMode` enumerations belong to the Syncfusion® .NET MAUI TreeGrid, so add `using Syncfusion.Maui.TreeGrid;` to the C# file. The `Columns` collection is a definition surface. It is not updated when the user reorders columns by dragging.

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

## Column header customization

Use [HeaderText](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_HeaderText) to change the header caption and [HeaderTextAlignment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_HeaderTextAlignment) and [CellTextAlignment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_CellTextAlignment) to align the header and the cell text. For a fully custom header, set [HeaderTemplate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.TreeGrid.TreeGridColumn.html#Syncfusion_Maui_TreeGrid_TreeGridColumn_HeaderTemplate).

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt.Columns>
    <gantt:GanttColumn MappingName="Name" HeaderText="Task Name" HeaderTextAlignment="Start" CellTextAlignment="Start" />
    <gantt:GanttColumn MappingName="Progress" HeaderText="% Complete" HeaderTextAlignment="Center" CellTextAlignment="Center" />
    <gantt:GanttColumn MappingName="StartDate" Format="MM/dd/yyyy">
        <gantt:GanttColumn.HeaderTemplate>
            <DataTemplate>
                <Label Text="Starts On" FontAttributes="Bold" VerticalOptions="Center" Padding="8,0" />
            </DataTemplate>
        </gantt:GanttColumn.HeaderTemplate>
    </gantt:GanttColumn>
</gantt:SfGantt.Columns>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.Columns.Add(new GanttColumn
{
    MappingName = "Name",
    HeaderText = "Task Name",
    HeaderTextAlignment = TextAlignment.Start,
    CellTextAlignment = TextAlignment.Start
});
gantt.Columns.Add(new GanttColumn
{
    MappingName = "Progress",
    HeaderText = "% Complete",
    HeaderTextAlignment = TextAlignment.Center,
    CellTextAlignment = TextAlignment.Center
});
gantt.Columns.Add(new GanttColumn
{
    MappingName = "StartDate",
    Format = "MM/dd/yyyy",
    HeaderTemplate = new DataTemplate(() => new Label
    {
        Text = "Starts On",
        FontAttributes = FontAttributes.Bold,
        VerticalOptions = LayoutOptions.Center,
        Padding = new Thickness(8, 0)
    })
});

{% endhighlight %}
{% endtabs %}

## Resizing columns

Set [AllowResizing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowResizing) to `true` to let users resize a column by dragging the edge of its header. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowResizing)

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

Set [AllowReordering](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowReordering) to `true` to let users change the column order by dragging a header. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowReordering)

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

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_FrozenColumns)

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

* [Task Mapping](https://help.syncfusion.com/gantt-sdk/maui/gantt/task-mapping) explains how task properties are mapped to Gantt fields.
* [Editing](https://help.syncfusion.com/gantt-sdk/maui/gantt/editing) explains how to edit the values shown in the columns.
