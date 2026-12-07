---
layout: post
title: Timeline in .NET MAUI Gantt | Syncfusion
description: Learn how to change the timeline tiers, view modes, date range, scrolling, appearance, event markers and indicators in the Syncfusion® .NET MAUI Gantt control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Timeline in .NET MAUI Gantt

The timeline is the header and the chart area on the right side of the [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control. The header is made of two tiers, a top tier that groups the cells of a bottom tier. You can change the unit of each tier, the project date range, the appearance, and add event markers and task indicators.

The samples on this page use the `GanttTask` and `GanttViewModel` classes created in `Getting Started`.

## Timeline tiers and view modes

The [TimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TimelineSettings) property holds a [GanttTimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html) object. Its [TopTier](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TopTier) and [BottomTier](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BottomTier) properties are [GanttTimelineTierSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html) objects. The bottom tier sets the width of the timeline, and the top tier groups its cells. By default, the top tier shows weeks and the bottom tier shows days.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html)

Each tier has the following properties:

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Mode" aria-label="Mode API reference">Mode</a></td>
<td>The unit of time of the tier. It accepts the values of the <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html" aria-label="TimelineViewMode API reference">TimelineViewMode</a> enumeration: <code>None</code>, <code>Minutes</code>, <code>Hour</code>, <code>Day</code>, <code>Week</code>, <code>Month</code> and <code>Year</code>. Set the top tier to <code>None</code> to show a single tier.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Count" aria-label="Count API reference">Count</a></td>
<td>The number of units that each cell of the tier spans. The default is 1.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Format" aria-label="Format API reference">Format</a></td>
<td>The .NET date and time format string of the cell labels. When it is empty, a default format is chosen for the mode.</td>
</tr>
</table>

### Steps

1. Create a `GanttTimelineSettings` object and assign it to `TimelineSettings`.
2. Set the `Mode` of the `TopTier` and the `BottomTier`.
3. Optionally set `Count` and `Format`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt x:Name="gantt"
               DataSource="{Binding Tasks}">
    <gantt:SfGantt.TimelineSettings>
        <gantt:GanttTimelineSettings>
            <gantt:GanttTimelineSettings.TopTier>
                <gantt:GanttTimelineTierSettings Mode="Month" Format="MMMM yyyy" />
            </gantt:GanttTimelineSettings.TopTier>
            <gantt:GanttTimelineSettings.BottomTier>
                <gantt:GanttTimelineTierSettings Mode="Week" />
            </gantt:GanttTimelineSettings.BottomTier>
        </gantt:GanttTimelineSettings>
    </gantt:SfGantt.TimelineSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.TimelineSettings = new GanttTimelineSettings
{
    TopTier = new GanttTimelineTierSettings
    {
        Mode = TimelineViewMode.Month,
        Format = "MMMM yyyy"
    },
    BottomTier = new GanttTimelineTierSettings
    {
        Mode = TimelineViewMode.Week
    }
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt timeline tiers](images/maui-gantt-timeline-tiers.png)

### Showing a single tier

Set the mode of the top tier to `None` to show only the bottom tier.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}">
    <gantt:SfGantt.TimelineSettings>
        <gantt:GanttTimelineSettings>
            <gantt:GanttTimelineSettings.TopTier>
                <gantt:GanttTimelineTierSettings Mode="None" />
            </gantt:GanttTimelineSettings.TopTier>
            <gantt:GanttTimelineSettings.BottomTier>
                <gantt:GanttTimelineTierSettings Mode="Day" Count="2" />
            </gantt:GanttTimelineSettings.BottomTier>
        </gantt:GanttTimelineSettings>
    </gantt:SfGantt.TimelineSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.TimelineSettings.TopTier.Mode = TimelineViewMode.None;
gantt.TimelineSettings.BottomTier.Mode = TimelineViewMode.Day;
gantt.TimelineSettings.BottomTier.Count = 2;

{% endhighlight %}
{% endtabs %}

## Day width

The [DayWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWidth) property sets the width of a single day in pixels. Increase the value to zoom into the timeline and decrease it to zoom out.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWidth)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               DayWidth="60" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.DayWidth = 60;

{% endhighlight %}
{% endtabs %}

## Project date range

By default, the timeline range is calculated from the tasks. Use the following properties to set the range yourself:

* [ProjectStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectStartDate) is the first date of the visible project timeline. When it is `null`, the timeline starts at [StartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_StartDate), or at the earliest task when `StartDate` is also `null`.
* [ProjectEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectEndDate) is the last date of the visible project timeline. When it is `null`, the timeline ends at [EndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EndDate), or at the latest task.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectStartDate)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               ProjectStartDate="2021-04-01"
               ProjectEndDate="2021-06-30" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.ProjectStartDate = new DateTime(2021, 4, 1);
gantt.ProjectEndDate = new DateTime(2021, 6, 30);

{% endhighlight %}
{% endtabs %}

To change the dates at run time, call the [UpdateProjectDates](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateProjectDates) method. It sets both dates and builds the timeline again.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.UpdateProjectDates(new DateTime(2021, 4, 1), new DateTime(2021, 7, 31));

{% endhighlight %}
{% endtabs %}

## Scrolling the timeline

* [ScrollToTimelineAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTimelineAsync) scrolls the chart horizontally so that a date is in view. The vertical position is kept.
* [ScrollToTaskbarAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarAsync) scrolls the chart so that the task bar of a task, identified by its id, is in view. Collapsed parent tasks are expanded first.
* [ScrollToTaskbarOnClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick) scrolls the chart to the task bar when the user selects a row. The default is `false`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTimelineAsync)

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

await gantt.ScrollToTimelineAsync(new DateTime(2021, 5, 17));
await gantt.ScrollToTaskbarAsync(12);

gantt.ScrollToTaskbarOnClick = true;

{% endhighlight %}
{% endtabs %}

## Timeline appearance

The following properties of [GanttTimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html) change how the timeline looks.

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_Background" aria-label="Background API reference">Background</a></td>
<td>The background of the timeline header.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderBrush" aria-label="BorderBrush API reference">BorderBrush</a> and <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderThickness" aria-label="BorderThickness API reference">BorderThickness</a></td>
<td>The color and thickness of the timeline border.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TimelineTextStyle" aria-label="TimelineTextStyle API reference">TimelineTextStyle</a></td>
<td>The text style of the header labels, as a <a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="GanttTextStyle API reference">GanttTextStyle</a>.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_NonWorkingDayBackground" aria-label="NonWorkingDayBackground API reference">NonWorkingDayBackground</a></td>
<td>The background of the non-working days.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayBackground" aria-label="HolidayBackground API reference">HolidayBackground</a></td>
<td>The background of the holidays.</td>
</tr>
</table>

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}">
    <gantt:SfGantt.TimelineSettings>
        <gantt:GanttTimelineSettings Background="#F3EDF7"
                                     BorderBrush="#CAC4D0"
                                     BorderThickness="1">
            <gantt:GanttTimelineSettings.TimelineTextStyle>
                <gantt:GanttTextStyle TextColor="#49454F" FontSize="12" FontAttributes="Bold" />
            </gantt:GanttTimelineSettings.TimelineTextStyle>
        </gantt:GanttTimelineSettings>
    </gantt:SfGantt.TimelineSettings>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.TimelineSettings.Background = new SolidColorBrush(Color.FromArgb("#F3EDF7"));
gantt.TimelineSettings.BorderBrush = new SolidColorBrush(Color.FromArgb("#CAC4D0"));
gantt.TimelineSettings.BorderThickness = new Thickness(1);
gantt.TimelineSettings.TimelineTextStyle = new GanttTextStyle
{
    TextColor = Color.FromArgb("#49454F"),
    FontSize = 12,
    FontAttributes = FontAttributes.Bold
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt timeline appearance](images/maui-gantt-timeline-appearance.png)

## Event markers

An event marker draws a vertical line with a label at a day in the chart. Add [GanttEventMarker](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html) objects to the [EventMarkers](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EventMarkers) collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EventMarkers)

<table>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Day" aria-label="Day API reference">Day</a></td>
<td>The day of the marker. The time part is ignored. A marker with the default value is not drawn.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Label" aria-label="Label API reference">Label</a></td>
<td>The label text. When it is empty, only the line is drawn.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Top" aria-label="Top API reference">Top</a></td>
<td>The vertical offset of the label from the top of the chart. When it is <code>null</code>, the labels are stacked automatically.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_StrokeColor" aria-label="StrokeColor API reference">StrokeColor</a></td>
<td>The color of the marker line. When it is <code>null</code>, the theme color is used.</td>
</tr>
<tr>
<td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_LabelBackgroundColor" aria-label="LabelBackgroundColor API reference">LabelBackgroundColor</a></td>
<td>The background of the label. When it is <code>null</code>, the theme color is used.</td>
</tr>
</table>

The [EventMarkerLineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLineColor), [EventMarkerLabelBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelBackground) and [EventMarkerLabelTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelTextColor) properties of `TimelineSettings` set the default colors for all markers.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               EventMarkers="{Binding Markers}" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.EventMarkers = new ObservableCollection<GanttEventMarker>
{
    new GanttEventMarker { Day = new DateTime(2021, 4, 12), Label = "Kick-off" },
    new GanttEventMarker { Day = new DateTime(2021, 5, 3), Label = "Review", StrokeColor = Colors.OrangeRed }
};

{% endhighlight %}
{% highlight c# tabtitle="GanttViewModel.cs" %}

public ObservableCollection<GanttEventMarker> Markers { get; } = new ObservableCollection<GanttEventMarker>
{
    new GanttEventMarker { Day = new DateTime(2021, 4, 12), Label = "Kick-off" },
    new GanttEventMarker { Day = new DateTime(2021, 5, 3), Label = "Review", StrokeColor = Colors.OrangeRed }
};

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt event markers](images/maui-gantt-event-markers.png)

## Indicators

An indicator draws a name at a date in the row of a task. Add a collection of [GanttIndicator](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html) objects, which have a `Date` and a `Name`, to your task class, and map it with the [Indicators](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Indicators) field. Set the [IndicatorTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_IndicatorTextColor) property of `TimelineSettings` to change the text color.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html)

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}">
    <gantt:SfGantt.GanttTaskFields>
        <gantt:GanttTaskFields Id="Id"
                               Name="Name"
                               StartDate="StartDate"
                               EndDate="EndDate"
                               Progress="Progress"
                               Child="Children"
                               Indicators="Indicators" />
    </gantt:SfGantt.GanttTaskFields>
</gantt:SfGantt>

{% endhighlight %}
{% highlight c# tabtitle="GanttTask.cs" %}

public class GanttTask
{
    public int Id { get; set; }
    public string? Name { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public double Progress { get; set; }
    public IList<GanttTask>? Children { get; set; }
    public List<GanttIndicator>? Indicators { get; set; }
}

{% endhighlight %}
{% highlight c# tabtitle="GanttViewModel.cs" %}

new GanttTask
{
    Id = 3,
    Name = "Draft",
    StartDate = new DateTime(2021, 4, 11),
    EndDate = new DateTime(2021, 4, 17),
    Indicators = new List<GanttIndicator>
    {
        new GanttIndicator { Date = new DateTime(2021, 4, 4), Name = "Review" }
    }
}

{% endhighlight %}
{% endtabs %}

## Output

![MAUI Gantt indicators](images/maui-gantt-indicators.png)

## Timeline virtualization

For a long timeline, set the [EnableTimelineVirtualization](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnableTimelineVirtualization) property to `true`. Virtualization changes only how the timeline is drawn. It does not change the task hierarchy, the expand state, the selection or the visible tasks. The default is `false`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<gantt:SfGantt DataSource="{Binding Tasks}"
               EnableTimelineVirtualization="True" />

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

gantt.EnableTimelineVirtualization = true;

{% endhighlight %}
{% endtabs %}

## See also

* `Scheduling`
* `Task Mapping`
