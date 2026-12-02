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

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in [Getting Started](https://help.syncfusion.com/gantt-sdk/maui/gantt/getting-started).

## Sorting by a single column

Set the [AllowSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSorting) property to `true`. The user can then tap a column header to sort the tasks by that column. Tap the header again to change the sort direction. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSorting)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               AllowSorting="True">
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
{% endtabs %}

## Output

![MAUI Gantt sorting](images/sorting/gantt-sorting.png)

## Sorting by multiple columns

Set the [AllowMultiSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowMultiSorting) property to `true` to sort by several columns at the same time. `AllowMultiSorting` takes precedence over `AllowSorting`: when it is `true`, the grid uses multiple sorting even when `AllowSorting` is `false`. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowMultiSorting)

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

The [SortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SortSettings) property holds a [GanttSortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html) object. Add `SortColumnDescription` objects to its [Columns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_Columns) collection to sort the tasks without any user action. A `SortColumnDescription` has two properties:

* `ColumnName` is the mapping name of the column, which is the name of the property in your task class.
* `SortDirection` is the sort direction, `Ascending` or `Descending`.

When the user taps a header, the new sort also appears in this collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html)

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

N> Sorting is applied only when sorting is allowed and at least one sort column exists. Set `AllowSorting` or `AllowMultiSorting` to `true` before you add the sort columns.

## Returning to the unsorted order

Set the [AllowUnSort](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_AllowUnSort) property of `SortSettings` to `true` to let the user tap a header a third time to remove the sort. A column then cycles through ascending, descending and unsorted. The default value is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_AllowUnSort)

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

## Output

![MAUI Gantt multiple sorting](images/sorting/gantt-multi-sorting.png)

## See also

* [Columns](https://help.syncfusion.com/gantt-sdk/maui/gantt/columns)
* [Row Drag and Drop](https://help.syncfusion.com/gantt-sdk/maui/gantt/row-drag-and-drop)
