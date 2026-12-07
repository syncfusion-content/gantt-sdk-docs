---
layout: post
title: Taskbar Customization in .NET MAUI Gantt | Syncfusion
description: Learn how to customize task bars, progress, milestones, labels, baselines, row height and connector lines in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Taskbar Customization in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control draws every task as a task bar in the timeline chart. You can change the colors of parent and child task bars and of their progress, show text labels around task bars, display milestones and baselines, and change the height of rows and task bars.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Task bar colors

Parent tasks (tasks that have child tasks) and child tasks have separate settings:

* [ParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ParentNodeSettings) holds a [GanttParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html) object.
* [ChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ChildNodeSettings) holds a [GanttChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html) object.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ChildNodeSettings)

<table>
<tr>
<th>Property</th>
<th>Available in</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_TaskBarBackground" aria-label="TaskBarBackground API reference">TaskBarBackground</a></td>
<td>Parent and child settings</td>
<td>Fill color of the task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ProgressBackground" aria-label="ProgressBackground API reference">ProgressBackground</a></td>
<td>Parent and child settings</td>
<td>Fill color of the completed part of the task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ManualTaskBarBackground" aria-label="ManualTaskBarBackground API reference">ManualTaskBarBackground</a></td>
<td>Child settings</td>
<td>Fill color of a manually scheduled child task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ManualParentMarkerBackground" aria-label="ManualParentMarkerBackground API reference">ManualParentMarkerBackground</a></td>
<td>Parent settings</td>
<td>Color of the marker of a manually scheduled parent task.</td>
</tr>
</table>

### Steps

1. Create a `GanttParentNodeSettings` and a `GanttChildNodeSettings` object.
2. Set the brush properties that you want to change.
3. Assign them to the `ParentNodeSettings` and `ChildNodeSettings` properties of `SfGantt`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.ParentNodeSettings>
        <gantt:GanttParentNodeSettings TaskBarBackground="#FFC107"
                                       ProgressBackground="#FF8F00" />
    </gantt:SfGantt.ParentNodeSettings>
    <gantt:SfGantt.ChildNodeSettings>
        <gantt:GanttChildNodeSettings TaskBarBackground="#80CBC4"
                                      ProgressBackground="#00796B" />
    </gantt:SfGantt.ChildNodeSettings>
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
gantt.ParentNodeSettings = new GanttParentNodeSettings
{
    TaskBarBackground = new SolidColorBrush(Color.FromArgb("#FFC107")),
    ProgressBackground = new SolidColorBrush(Color.FromArgb("#FF8F00"))
};
gantt.ChildNodeSettings = new GanttChildNodeSettings
{
    TaskBarBackground = new SolidColorBrush(Color.FromArgb("#80CBC4")),
    ProgressBackground = new SolidColorBrush(Color.FromArgb("#00796B"))
};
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

![MAUI Gantt task bar colors](images/maui-gantt-taskbar-colors.png)

## Progress indicator

The completed part of a task bar is drawn from the value of the property mapped to [Progress](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress). The value is a percentage from 0 to 100. Use `ProgressBackground`, shown above, to change the color of the completed part. To show the progress value as text on the task bar, use a [task label](#labels).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress)

## Milestones

A milestone is a task with no duration that marks an important date. A milestone is drawn as a diamond at the start date of the task.

To mark a task as a milestone, map the [Milestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone) property to a Boolean property of your task class.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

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

{% endhighlight %}
{% highlight c# tabtitle="GanttViewModel.cs" %}

new GanttTask
{
    Id = 5,
    Name = "Approval",
    StartDate = new DateTime(2021, 4, 8),
    EndDate = new DateTime(2021, 4, 8),
    Predecessors = "3,4",
    IsMilestone = true
}

{% endhighlight %}
{% endtabs %}

To convert an existing task into a milestone with zero duration at run time, call [ConvertToMilestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConvertToMilestone) with the task id. It does nothing for an unknown id or for a parent task.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ConvertToMilestone("12");

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt milestones](images/maui-gantt-milestones.png)

## Labels

Use the [LabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_LabelSettings) property to show text before, after and inside task bars. It holds a [GanttLabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html) object.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_LabelSettings)

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabel" aria-label="LeftLabel API reference">LeftLabel</a></td>
<td>Name of the task property whose value is shown to the left of the task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabel" aria-label="RightLabel API reference">RightLabel</a></td>
<td>Name of the task property whose value is shown to the right of the task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabel" aria-label="TaskLabel API reference">TaskLabel</a></td>
<td>Name of the task property whose value is shown inside the task bar.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabelTextStyle" aria-label="LeftLabelTextStyle API reference">LeftLabelTextStyle</a>, <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabelTextStyle" aria-label="RightLabelTextStyle API reference">RightLabelTextStyle</a>, <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabelTextStyle" aria-label="TaskLabelTextStyle API reference">TaskLabelTextStyle</a></td>
<td>Text style of each label. A <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="GanttTextStyle API reference">GanttTextStyle</a> sets <code>TextColor</code>, <code>FontSize</code>, <code>FontFamily</code>, <code>FontAttributes</code> and <code>FontAutoScalingEnabled</code>.</td>
</tr>
</table>

Each label value is the **name** of a property of your task class. The value of that property is formatted with the current culture and displayed. No label is shown while the name is empty.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.LabelSettings>
        <gantt:GanttLabelSettings LeftLabel="Name"
                                  TaskLabel="Progress">
            <gantt:GanttLabelSettings.LeftLabelTextStyle>
                <gantt:GanttTextStyle TextColor="#1C1B1F" FontSize="12" />
            </gantt:GanttLabelSettings.LeftLabelTextStyle>
            <gantt:GanttLabelSettings.TaskLabelTextStyle>
                <gantt:GanttTextStyle TextColor="White" FontSize="11" FontAttributes="Bold" />
            </gantt:GanttLabelSettings.TaskLabelTextStyle>
        </gantt:GanttLabelSettings>
    </gantt:SfGantt.LabelSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.LabelSettings = new GanttLabelSettings
{
    LeftLabel = "Name",
    TaskLabel = "Progress",
    LeftLabelTextStyle = new GanttTextStyle { TextColor = Color.FromArgb("#1C1B1F"), FontSize = 12 },
    TaskLabelTextStyle = new GanttTextStyle { TextColor = Colors.White, FontSize = 11, FontAttributes = FontAttributes.Bold }
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt task bar labels](images/maui-gantt-labels.png)

## Baseline

A baseline shows the originally planned dates of a task under its task bar, so you can compare the plan with the current schedule.

### Steps

1. Add the planned dates to the task class (for example, `BaselineStartDate` and `BaselineEndDate`).
2. Map them with [BaseLineStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate) and [BaseLineEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate).
3. Set [RenderBaseline](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RenderBaseline) to `true`. The default value is `false`.
4. Optionally, change the color with [BaselineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_BaselineColor).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RenderBaseline)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}"
               RenderBaseline="True"
               BaselineColor="#E57373">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Child="Children"
                               BaseLineStartDate="BaselineStartDate"
                               BaseLineEndDate="BaselineEndDate" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SfGantt gantt = new SfGantt();
gantt.RenderBaseline = true;
gantt.BaselineColor = new SolidColorBrush(Color.FromArgb("#E57373"));
gantt.GanttTaskFields = new GanttTaskFields
{
    Id = "Id",
    Name = "Name",
    StartDate = "StartDate",
    EndDate = "EndDate",
    Progress = "Progress",
    Child = "Children",
    BaseLineStartDate = "BaselineStartDate",
    BaseLineEndDate = "BaselineEndDate"
};
gantt.DataSource = viewModel.Tasks;

{% endhighlight %}
{% highlight c# tabtitle="GanttTask.cs" %}

public class GanttTask
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public double Progress { get; set; }
    public DateTime BaselineStartDate { get; set; }
    public DateTime BaselineEndDate { get; set; }
    public IList<GanttTask>? Children { get; set; }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt baseline](images/maui-gantt-baseline.png)

## Row height and task bar height

The [RowHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RowHeight) property sets the height of every task row in both the grid and the chart. The default value is `48`. The [TaskbarHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskbarHeight) property sets the height of the task bars. A value that is larger than the row height is limited to the row height, and the task bar stays centered in the row.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RowHeight)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               RowHeight="56"
               TaskbarHeight="24" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.RowHeight = 56;
gantt.TaskbarHeight = 24;

{% endhighlight %}
{% endtabs %}

## Grid lines and connector lines

The [GridLines](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GridLines) property chooses which grid lines are drawn in the grid and the chart. The values are `Horizontal` (default), `Vertical`, `Both` and `None`. The lines that connect dependent task bars are customized with [ConnectorLineBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineBackground) (color) and [ConnectorLineWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineWidth) (width in pixels, default `1`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GridLines)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               GridLines="Both"
               ConnectorLineBackground="#E64A19"
               ConnectorLineWidth="2" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.GridLines = GridLine.Both;
gantt.ConnectorLineBackground = new SolidColorBrush(Color.FromArgb("#E64A19"));
gantt.ConnectorLineWidth = 2;

{% endhighlight %}
{% endtabs %}

## See Also

* `Task Mapping` explains the task fields used by milestones and baselines.
* `Dependencies` explains how connector lines are created.
