---
layout: post
title: Taskbar Customization in .NET MAUI Gantt | Syncfusion
description: Customize task bars in the Syncfusion .NET MAUI Gantt control with progress, milestones, labels, baselines, adjustable heights, and connector line styling.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Taskbar Customization in .NET MAUI Gantt

The [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control draws every task as a task bar in the timeline chart. The control supports customizing parent and child task bar and progress colors, displaying labels, showing milestones and baselines, and adjusting row and task bar heights.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Task bar colors

Parent tasks (tasks that have child tasks) and child tasks have separate settings:

* [ParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ParentNodeSettings) holds a [GanttParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html) object.
* [ChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ChildNodeSettings) holds a [GanttChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html) object.

| Property | Available in | Description |
| --- | --- | --- |
| [TaskbarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_TaskbarBackground) | Parent and child settings | Fill color of the task bar. |
| [ProgressBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ProgressBackground) | Parent and child settings | Fill color of the completed part of the task bar. |
| [ManualTaskbarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ManualTaskbarBackground) | Child settings | Fill color of a manually scheduled child task bar. |
| [ManualParentMarkerBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ManualParentMarkerBackground) | Parent settings | Color of the marker of a manually scheduled parent task. |

### Steps

1. Create a `GanttParentNodeSettings` and a `GanttChildNodeSettings` object.
2. Set the brush properties to customize.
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

## Milestones

A milestone is a task with no duration that marks an important date. A milestone is drawn as a diamond at the start date of the task.

To mark a task as a milestone, map the [Milestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone) property to a Boolean property of the task class.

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

To convert an existing task into a milestone with zero duration at run time, call [ConvertToMilestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConvertToMilestone_) with the task id. It does nothing for an unknown id or for a parent task.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ConvertToMilestone("12");

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt milestones](images/maui-gantt-milestones.png)

## Labels

Use the [LabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_LabelSettings) property to show text before, after and inside task bars. It holds a [GanttLabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html) object.

| Property | Description |
| --- | --- |
| [LeftLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabel) | Name of the task property whose value is shown to the left of the task bar. |
| [RightLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabel) | Name of the task property whose value is shown to the right of the task bar. |
| [TaskLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabel) | Name of the task property whose value is shown inside the task bar. |
| [LeftLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabelTextStyle), [RightLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabelTextStyle), [TaskLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabelTextStyle) | Text style of each label. A [GanttTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html) sets <code>TextColor</code>, <code>FontSize</code>, <code>FontFamily</code>, <code>FontAttributes</code> and <code>FontAutoScalingEnabled</code>. |

Each label value is the **name** of a property of the task class. The value of that property is formatted with the current culture and displayed. No label is shown while the name is empty.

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

![MAUI Gantt task bar labels](images/maui-gantt-labels.png)

## Baseline

A baseline shows the originally planned dates of a task under its task bar, to compare the plan with the current schedule.

### Steps

1. Add the planned dates to the task class (for example, `BaselineStartDate` and `BaselineEndDate`).
2. Map them with [BaseLineStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate) and [BaseLineEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate).
3. Set [RenderBaseline](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RenderBaseline) to `true`. The default value is `false`.
4. Optionally, change the color with [BaselineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_BaselineColor).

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

* [Task Mapping](/gantt-sdk/maui/gantt-chart/task-mapping) explains the task fields used by milestones and baselines.
* [Dependencies](/gantt-sdk/maui/gantt-chart/dependencies) explains how connector lines are created.
