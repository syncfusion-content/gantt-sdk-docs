---
layout: post
title: Properties, Methods and Events of .NET MAUI Gantt | Syncfusion
description: This section lists the properties, methods, events and enumerations of the Syncfusion® .NET MAUI Gantt (SfGantt) control.
platform: gantt-sdk
control: Gantt
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# API Reference for .NET MAUI Gantt

This page lists the public members of the [SfGantt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html) control and of the classes that configure it. Each name links to the API reference.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html)


## SfGantt

### Properties

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GridLines" aria-label="View GridLines property in API reference">GridLines</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html" aria-label="View GridLine type in API reference">GridLine</a></td>
    <td>Gets or sets which grid lines are displayed in the tree grid and the chart.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_BaselineColor" aria-label="View BaselineColor property in API reference">BaselineColor</a></td>
    <td>Brush</td>
    <td>Gets or sets the color of the baseline bar drawn under task bars when RenderBaseline is enabled.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RenderBaseline" aria-label="View RenderBaseline property in API reference">RenderBaseline</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether baselines are rendered under task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ChildNodeSettings" aria-label="View ChildNodeSettings property in API reference">ChildNodeSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html" aria-label="View GanttChildNodeSettings type in API reference">GanttChildNodeSettings</a></td>
    <td>Gets or sets the settings used to render child nodes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ParentNodeSettings" aria-label="View ParentNodeSettings property in API reference">ParentNodeSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html" aria-label="View GanttParentNodeSettings type in API reference">GanttParentNodeSettings</a></td>
    <td>Gets or sets the settings used to render parent nodes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_LabelSettings" aria-label="View LabelSettings property in API reference">LabelSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html" aria-label="View GanttLabelSettings type in API reference">GanttLabelSettings</a></td>
    <td>Gets or sets the settings of the labels shown before, after and inside task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ShowHolidays" aria-label="View ShowHolidays property in API reference">ShowHolidays</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether holidays are displayed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineBackground" aria-label="View ConnectorLineBackground property in API reference">ConnectorLineBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to draw the dependency connector lines.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource" aria-label="View DataSource property in API reference">DataSource</a></td>
    <td>IEnumerable?</td>
    <td>Gets or sets the collection of task records bound to the control.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttTaskFields" aria-label="View GanttTaskFields property in API reference">GanttTaskFields</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html" aria-label="View GanttTaskFields type in API reference">GanttTaskFields?</a></td>
    <td>Gets or sets the mapping that resolves task property names from the data source.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SplitterSettings" aria-label="View SplitterSettings property in API reference">SplitterSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html" aria-label="View GanttSplitterSettings type in API reference">GanttSplitterSettings</a></td>
    <td>Gets or sets the options that configure the splitter between the TreeGrid and the timeline: position, column-based position, view, size limits, resize permission and appearance.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EditSettings" aria-label="View EditSettings property in API reference">EditSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html" aria-label="View GanttEditSettings type in API reference">GanttEditSettings</a></td>
    <td>Gets or sets the editing options: grid editing (AllowEditing) and chart interaction editing (AllowTaskbarEditing).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TimelineSettings" aria-label="View TimelineSettings property in API reference">TimelineSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html" aria-label="View GanttTimelineSettings type in API reference">GanttTimelineSettings</a></td>
    <td>Gets or sets the timeline appearance and type settings.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_StartDate" aria-label="View StartDate property in API reference">StartDate</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the explicit timeline start date, or null to derive it from the tasks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EndDate" aria-label="View EndDate property in API reference">EndDate</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the explicit timeline end date, or null to derive it from the tasks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RowHeight" aria-label="View RowHeight property in API reference">RowHeight</a></td>
    <td>double</td>
    <td>Gets or sets the height of each task row in pixels.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWidth" aria-label="View DayWidth property in API reference">DayWidth</a></td>
    <td>double</td>
    <td>Gets or sets the pixel width of a single day on the timeline.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskBarBackground" aria-label="View TaskBarBackground property in API reference">TaskBarBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProgressBarBackground" aria-label="View ProgressBarBackground property in API reference">ProgressBarBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill the progress portion of task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Toolbar" aria-label="View Toolbar property in API reference">Toolbar</a></td>
    <td>ObservableCollection&lt;object&gt;</td>
    <td>Gets or sets the toolbar entries, rendered in collection order.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EventMarkers" aria-label="View EventMarkers property in API reference">EventMarkers</a></td>
    <td>ObservableCollection&lt;GanttEventMarker&gt;</td>
    <td>Gets or sets the event markers, drawn as vertical lines with labels at their days.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Columns" aria-label="View Columns property in API reference">Columns</a></td>
    <td>ObservableCollection&lt;GanttColumn&gt;</td>
    <td>Gets the collection of user-defined grid columns.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoGenerateColumnsMode" aria-label="View AutoGenerateColumnsMode property in API reference">AutoGenerateColumnsMode</a></td>
    <td>AutoGenerateColumnsMode</td>
    <td>Gets or sets the mode that determines how grid columns are automatically generated from the data source.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowResizing" aria-label="View AllowResizing property in API reference">AllowResizing</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether grid columns can be resized by dragging their header edges.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowReordering" aria-label="View AllowReordering property in API reference">AllowReordering</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether grid columns can be reordered by dragging their headers.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_FrozenColumns" aria-label="View FrozenColumns property in API reference">FrozenColumns</a></td>
    <td>int</td>
    <td>Gets or sets the number of grid columns to freeze on the left edge of the grid pane.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents" aria-label="View GanttEvents property in API reference">GanttEvents</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html" aria-label="View GanttEvents type in API reference">GanttEvents</a></td>
    <td>Gets or sets the object that groups every Gantt event.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSelection" aria-label="View AllowSelection property in API reference">AllowSelection</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether tasks can be selected.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectedRowIndex" aria-label="View SelectedRowIndex property in API reference">SelectedRowIndex</a></td>
    <td>int</td>
    <td>Gets or sets the zero-based index of the row that is selected when the control loads, in the current display order.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllParentTasks" aria-label="View CollapseAllParentTasks property in API reference">CollapseAllParentTasks</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the parent tasks are collapsed when the data is loaded, so only the root rows are visible.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DateFormat" aria-label="View DateFormat property in API reference">DateFormat</a></td>
    <td>string</td>
    <td>Gets or sets the date format used by the date columns of the grid and by date values shown in task labels, for example &quot;MM/dd/yyyy&quot;.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectStartDate" aria-label="View ProjectStartDate property in API reference">ProjectStartDate</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the first date of the visible project timeline.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectEndDate" aria-label="View ProjectEndDate property in API reference">ProjectEndDate</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the last date of the visible project timeline.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoCalculateDateScheduling" aria-label="View AutoCalculateDateScheduling property in API reference">AutoCalculateDateScheduling</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the missing value among the start date, end date and duration of a task is calculated from the other two.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DependencyTypes" aria-label="View DependencyTypes property in API reference">DependencyTypes</a></td>
    <td>IList&lt;GanttDependencyType&gt;</td>
    <td>Gets or sets the relationship types that can be used for dependencies.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineWidth" aria-label="View ConnectorLineWidth property in API reference">ConnectorLineWidth</a></td>
    <td>int</td>
    <td>Gets or sets the width, in pixels, of the dependency connector lines.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskbarHeight" aria-label="View TaskbarHeight property in API reference">TaskbarHeight</a></td>
    <td>int?</td>
    <td>Gets or sets the height, in pixels, of the taskbars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick" aria-label="View ScrollToTaskbarOnClick property in API reference">ScrollToTaskbarOnClick</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether selecting a row scrolls the chart horizontally so that the taskbar of that row comes into view.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop" aria-label="View AllowRowDragAndDrop property in API reference">AllowRowDragAndDrop</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether task rows can be reordered and moved to a different parent task by dragging them in the grid pane.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnablePredecessorValidation" aria-label="View EnablePredecessorValidation property in API reference">EnablePredecessorValidation</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether predecessor relationships are validated and drive task scheduling.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoUpdatePredecessorOffset" aria-label="View AutoUpdatePredecessorOffset property in API reference">AutoUpdatePredecessorOffset</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the offsets of the edited task&#x27;s incoming predecessor tokens are rewritten when its scheduling values change.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ValidateManualTasksOnLinking" aria-label="View ValidateManualTasksOnLinking property in API reference">ValidateManualTasksOnLinking</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether manually scheduled tasks (including manual parents) take part in predecessor validation and predecessor scheduling.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskMode" aria-label="View TaskMode property in API reference">TaskMode</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html" aria-label="View GanttScheduleMode type in API reference">GanttScheduleMode</a></td>
    <td>Gets or sets how task dates are scheduled.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IncludeWeekend" aria-label="View IncludeWeekend property in API reference">IncludeWeekend</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether every day outside WorkWeek becomes a working day (holidays excepted).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_HighlightWeekends" aria-label="View HighlightWeekends property in API reference">HighlightWeekends</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the timeline highlights days that are outside WorkWeek and are not holidays.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWorkingTimeCollection" aria-label="View DayWorkingTimeCollection property in API reference">DayWorkingTimeCollection</a></td>
    <td>ObservableCollection&lt;GanttDayWorkingTime&gt;</td>
    <td>Gets or sets the working time ranges of a day.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_WorkWeek" aria-label="View WorkWeek property in API reference">WorkWeek</a></td>
    <td>IList&lt;DayOfWeek&gt;</td>
    <td>Gets or sets the days of the work week.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Holidays" aria-label="View Holidays property in API reference">Holidays</a></td>
    <td>ObservableCollection&lt;GanttHoliday&gt;</td>
    <td>Gets or sets the holidays.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttSelectionSettings" aria-label="View GanttSelectionSettings property in API reference">GanttSelectionSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html" aria-label="View GanttSelectionSettings type in API reference">GanttSelectionSettings</a></td>
    <td>Gets or sets the selection options (SelectionMode and SelectionType).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSorting" aria-label="View AllowSorting property in API reference">AllowSorting</a></td>
    <td>bool</td>
    <td>Gets or sets whether header taps (and Columns) sort by a single column.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowMultiSorting" aria-label="View AllowMultiSorting property in API reference">AllowMultiSorting</a></td>
    <td>bool</td>
    <td>Gets or sets whether several columns can be sorted at once.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SortSettings" aria-label="View SortSettings property in API reference">SortSettings</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html" aria-label="View GanttSortSettings type in API reference">GanttSortSettings</a></td>
    <td>Gets or sets the sort options.</td>
</tr>
</table>


### Methods

<table>
<tr>
    <th>Name</th>
    <th>Returns and parameters</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAll" aria-label="View ExpandAll method in API reference">ExpandAll</a></td>
    <td>void ()</td>
    <td>Expands every task node in the task hierarchy.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAll" aria-label="View CollapseAll method in API reference">CollapseAll</a></td>
    <td>void ()</td>
    <td>Collapses every expandable task node in the task hierarchy.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandNode" aria-label="View ExpandNode method in API reference">ExpandNode</a></td>
    <td>void (object task)</td>
    <td>Expands the task node bound to the supplied record.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseNode" aria-label="View CollapseNode method in API reference">CollapseNode</a></td>
    <td>void (object task)</td>
    <td>Collapses the task node bound to the supplied record.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAllAsync" aria-label="View ExpandAllAsync method in API reference">ExpandAllAsync</a></td>
    <td>Task ()</td>
    <td>Expands every task node.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllAsync" aria-label="View CollapseAllAsync method in API reference">CollapseAllAsync</a></td>
    <td>Task ()</td>
    <td>Collapses every expandable task node.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandByKeyAsync" aria-label="View ExpandByKeyAsync method in API reference">ExpandByKeyAsync</a></td>
    <td>Task (object key)</td>
    <td>Expands the task with the given id.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseByKeyAsync" aria-label="View CollapseByKeyAsync method in API reference">CollapseByKeyAsync</a></td>
    <td>Task (object key)</td>
    <td>Collapses the task with the given id.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ClearSelectionAsync" aria-label="View ClearSelectionAsync method in API reference">ClearSelectionAsync</a></td>
    <td>Task ()</td>
    <td>Clears the selection in the grid and the chart.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectCellAsync" aria-label="View SelectCellAsync method in API reference">SelectCellAsync</a></td>
    <td>Task (object rowIndex, GanttColumn column)</td>
    <td>Selects the cell of a task in a column.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CancelEdit" aria-label="View CancelEdit method in API reference">CancelEdit</a></td>
    <td>void ()</td>
    <td>Cancels the cell edit in progress and closes an open edit dialog without saving.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRowCellIndexesAsync" aria-label="View GetSelectedRowCellIndexesAsync method in API reference">GetSelectedRowCellIndexesAsync</a></td>
    <td>Task&lt;List&lt;ValueTuple&lt;int, int&gt;&gt;&gt; ()</td>
    <td>Gets the row and cell indexes of the selected cells.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRecordsAsync" aria-label="View GetSelectedRecordsAsync method in API reference">GetSelectedRecordsAsync</a></td>
    <td>Task&lt;IList&lt;object&gt;&gt; ()</td>
    <td>Gets the bound records of the selected tasks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetCurrentViewRecords" aria-label="View GetCurrentViewRecords method in API reference">GetCurrentViewRecords</a></td>
    <td>IList&lt;object&gt; ()</td>
    <td>Gets the records of the tasks in view.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddPredecessor" aria-label="View AddPredecessor method in API reference">AddPredecessor</a></td>
    <td>void (int taskId, string predecessor)</td>
    <td>Adds a predecessor relationship to a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdatePredecessor" aria-label="View UpdatePredecessor method in API reference">UpdatePredecessor</a></td>
    <td>void (int taskId, string predecessor)</td>
    <td>Replaces the predecessors of a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RemovePredecessor" aria-label="View RemovePredecessor method in API reference">RemovePredecessor</a></td>
    <td>void (int taskId)</td>
    <td>Removes every predecessor of a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConvertToMilestone" aria-label="View ConvertToMilestone method in API reference">ConvertToMilestone</a></td>
    <td>void (string taskId)</td>
    <td>Converts a task into a milestone with zero duration.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddRecordAsync" aria-label="View AddRecordAsync method in API reference">AddRecordAsync</a></td>
    <td>Task (object record, int? rowIndex = null, RowPosition? position = null)</td>
    <td>Adds a task record.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DeleteRecordAsync" aria-label="View DeleteRecordAsync method in API reference">DeleteRecordAsync</a></td>
    <td>Task (int? taskId = null)</td>
    <td>Deletes a task with its children and the predecessor links that point to it.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IndentAsync" aria-label="View IndentAsync method in API reference">IndentAsync</a></td>
    <td>Task ()</td>
    <td>Indents the selected task under its previous sibling.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OutdentAsync" aria-label="View OutdentAsync method in API reference">OutdentAsync</a></td>
    <td>Task ()</td>
    <td>Promotes the selected task one level up.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateRecordByIDAsync" aria-label="View UpdateRecordByIDAsync method in API reference">UpdateRecordByIDAsync</a></td>
    <td>Task (object record)</td>
    <td>Updates the stored task that has the same id as record with the mapped values (name, dates, milestone flag, progress and predecessors) of record.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetTaskByID" aria-label="View GetTaskByID method in API reference">GetTaskByID</a></td>
    <td>object (string taskId)</td>
    <td>Gets the bound record of a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetRowTaskModel" aria-label="View GetRowTaskModel method in API reference">GetRowTaskModel</a></td>
    <td>GanttRowTaskModel (object task)</td>
    <td>Gets a snapshot of the runtime state of a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RefreshAsync" aria-label="View RefreshAsync method in API reference">RefreshAsync</a></td>
    <td>Task ()</td>
    <td>Re-renders the Gantt as on the initial load from the data source: every task is expanded, the selection and any edit in progress are discarded, and the chart scrolls back to the origin.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateProjectDates" aria-label="View UpdateProjectDates method in API reference">UpdateProjectDates</a></td>
    <td>void (DateTime? startDate, DateTime? endDate)</td>
    <td>Sets the project start and end dates and regenerates the timeline.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTimelineAsync" aria-label="View ScrollToTimelineAsync method in API reference">ScrollToTimelineAsync</a></td>
    <td>Task (DateTime timelineDate)</td>
    <td>Scrolls the chart horizontally so a date is in view.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarAsync" aria-label="View ScrollToTaskbarAsync method in API reference">ScrollToTaskbarAsync</a></td>
    <td>Task (int taskId)</td>
    <td>Scrolls the chart so the taskbar of a task is in view, expanding collapsed parents first.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync" aria-label="View SetSplitterPositionAsync method in API reference">SetSplitterPositionAsync</a></td>
    <td>Task (string position)</td>
    <td>Sets the width of the grid pane as a size string, for example &quot;30%&quot; or &quot;250&quot;.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync" aria-label="View SetSplitterPositionAsync method in API reference">SetSplitterPositionAsync</a></td>
    <td>Task (int columnIndex)</td>
    <td>Places the splitter at the right edge of a grid column.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync" aria-label="View SetSplitterPositionAsync method in API reference">SetSplitterPositionAsync</a></td>
    <td>Task (GanttSplitterView view)</td>
    <td>Shows the grid only, the chart only, or both.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnableItems" aria-label="View EnableItems method in API reference">EnableItems</a></td>
    <td>void (List&lt;GanttToolbarItems&gt; items, bool isEnable)</td>
    <td>Disables or re-enables built-in toolbar items.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenAddDialogAsync" aria-label="View OpenAddDialogAsync method in API reference">OpenAddDialogAsync</a></td>
    <td>Task ()</td>
    <td>Opens the add task dialog.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenEditDialogAsync" aria-label="View OpenEditDialogAsync method in API reference">OpenEditDialogAsync</a></td>
    <td>Task (int? taskId = null)</td>
    <td>Selects a task and opens the edit dialog for it.</td>
</tr>
</table>


## Events

The events of the Gantt are grouped in the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html) class. Access them through the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) property of `SfGantt`. See `Events` for details and samples.

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting" aria-label="View RowSelecting event in API reference">RowSelecting</a></td>
    <td>EventHandler&lt;TreeGridSelectionChangingEventArgs&gt;</td>
    <td>Occurs before the selected tasks change.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected" aria-label="View RowSelected event in API reference">RowSelected</a></td>
    <td>EventHandler&lt;TreeGridSelectionChangedEventArgs&gt;</td>
    <td>Occurs after the selected tasks changed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterCreated" aria-label="View SplitterCreated event in API reference">SplitterCreated</a></td>
    <td>EventHandler</td>
    <td>Occurs once after the splitter is created, following Loading.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizeStarted" aria-label="View SplitterResizeStarted event in API reference">SplitterResizeStarted</a></td>
    <td>EventHandler&lt;GridSplitterResizeStartedEventArgs&gt;</td>
    <td>Occurs when a splitter resize starts.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizing" aria-label="View SplitterResizing event in API reference">SplitterResizing</a></td>
    <td>EventHandler&lt;GridSplitterResizingEventArgs&gt;</td>
    <td>Occurs while the splitter is being resized.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResized" aria-label="View SplitterResized event in API reference">SplitterResized</a></td>
    <td>EventHandler&lt;GridSplitterResizeEndedEventArgs&gt;</td>
    <td>Occurs when a splitter resize ends.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanging" aria-label="View TaskConnectorChanging event in API reference">TaskConnectorChanging</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangeEventArgs.html" aria-label="View TaskConnectorChangeEventArgs type in API reference">TaskConnectorChangeEventArgs</a>&gt;</td>
    <td>Occurs before a dependency change is committed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanged" aria-label="View TaskConnectorChanged event in API reference">TaskConnectorChanged</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangedEventArgs.html" aria-label="View TaskConnectorChangedEventArgs type in API reference">TaskConnectorChangedEventArgs</a>&gt;</td>
    <td>Occurs after a dependency change was committed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Loading" aria-label="View Loading event in API reference">Loading</a></td>
    <td>EventHandler</td>
    <td>Occurs once before the Gantt first builds its tasks and layout.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Created" aria-label="View Created event in API reference">Created</a></td>
    <td>EventHandler</td>
    <td>Occurs once after the first layout has been rendered.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DataBound" aria-label="View DataBound event in API reference">DataBound</a></td>
    <td>EventHandler</td>
    <td>Occurs after task data is processed and rendered.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Destroyed" aria-label="View Destroyed event in API reference">Destroyed</a></td>
    <td>EventHandler</td>
    <td>Occurs when the handler is detached and the control is being disposed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_CellEditing" aria-label="View CellEditing event in API reference">CellEditing</a></td>
    <td>EventHandler&lt;TreeGridCurrentCellBeginEditEventArgs&gt;</td>
    <td>Occurs before a cell enters edit mode.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_EndEdit" aria-label="View EndEdit event in API reference">EndEdit</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html" aria-label="View TaskbarEditedEventArgs type in API reference">TaskbarEditedEventArgs</a>&gt;</td>
    <td>Occurs after an edit from a cell or the dialog was successfully committed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpening" aria-label="View DialogOpening event in API reference">DialogOpening</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenEventArgs.html" aria-label="View GanttDialogOpenEventArgs type in API reference">GanttDialogOpenEventArgs</a>&gt;</td>
    <td>Occurs before the edit dialog opens.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpened" aria-label="View DialogOpened event in API reference">DialogOpened</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenedEventArgs.html" aria-label="View GanttDialogOpenedEventArgs type in API reference">GanttDialogOpenedEventArgs</a>&gt;</td>
    <td>Occurs after the edit dialog has opened.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogClosing" aria-label="View DialogClosing event in API reference">DialogClosing</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogCloseEventArgs.html" aria-label="View GanttDialogCloseEventArgs type in API reference">GanttDialogCloseEventArgs</a>&gt;</td>
    <td>Occurs before the edit dialog closes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_OnToolbarClick" aria-label="View OnToolbarClick event in API reference">OnToolbarClick</a></td>
    <td>EventHandler&lt;ToolbarTappedEventArgs&gt;</td>
    <td>Occurs when a custom SfToolbarItem in Toolbar is tapped.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding" aria-label="View Expanding event in API reference">Expanding</a></td>
    <td>EventHandler&lt;TreeGridNodeExpandingEventArgs&gt;</td>
    <td>Occurs before a task node expands.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanded" aria-label="View Expanded event in API reference">Expanded</a></td>
    <td>EventHandler&lt;TreeGridNodeExpandedEventArgs&gt;</td>
    <td>Occurs after a task node expanded and the visible task collection has been refreshed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsing" aria-label="View Collapsing event in API reference">Collapsing</a></td>
    <td>EventHandler&lt;TreeGridNodeCollapsingEventArgs&gt;</td>
    <td>Occurs before a task node collapses.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsed" aria-label="View Collapsed event in API reference">Collapsed</a></td>
    <td>EventHandler&lt;TreeGridNodeCollapsedEventArgs&gt;</td>
    <td>Occurs after a task node collapsed and the visible task collection has been refreshed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing" aria-label="View TaskbarEditing event in API reference">TaskbarEditing</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditingEventArgs.html" aria-label="View TaskbarEditingEventArgs type in API reference">TaskbarEditingEventArgs</a>&gt;</td>
    <td>Occurs before a taskbar interaction (drag, resize, progress edit) begins.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited" aria-label="View TaskbarEdited event in API reference">TaskbarEdited</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html" aria-label="View TaskbarEditedEventArgs type in API reference">TaskbarEditedEventArgs</a>&gt;</td>
    <td>Occurs after a taskbar interaction (drag, resize, progress edit) has been committed to the data source.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting" aria-label="View RowDragStarting event in API reference">RowDragStarting</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDragStartingEventArgs.html" aria-label="View RowDragStartingEventArgs type in API reference">RowDragStartingEventArgs</a>&gt;</td>
    <td>Occurs before a row drag begins.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping" aria-label="View RowDropping event in API reference">RowDropping</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppingEventArgs.html" aria-label="View RowDroppingEventArgs type in API reference">RowDroppingEventArgs</a>&gt;</td>
    <td>Occurs before dragged rows are dropped on a target row.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped" aria-label="View RowDropped event in API reference">RowDropped</a></td>
    <td>EventHandler&lt;<a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppedEventArgs.html" aria-label="View RowDroppedEventArgs type in API reference">RowDroppedEventArgs</a>&gt;</td>
    <td>Occurs after the dragged rows were dropped and the hierarchy, grid and chart were synchronized.</td>
</tr>
</table>


## Settings and model classes

### GanttTaskFields

Maps the properties of a task class to the Gantt task fields.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Id" aria-label="View Id property in API reference">Id</a></td>
    <td>new string?</td>
    <td>Gets or sets the name of the data source property that holds the unique identifier of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Name" aria-label="View Name property in API reference">Name</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the name of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_StartDate" aria-label="View StartDate property in API reference">StartDate</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the start date of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_EndDate" aria-label="View EndDate property in API reference">EndDate</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the end date of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration" aria-label="View Duration property in API reference">Duration</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the duration of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress" aria-label="View Progress property in API reference">Progress</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the progress (0-100) of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId" aria-label="View ParentId property in API reference">ParentId</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the parent task identifier used to generate the hierarchy from a flat, self-referential data source.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child" aria-label="View Child property in API reference">Child</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the child task collection of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency" aria-label="View Dependency property in API reference">Dependency</a></td>
    <td>string?</td>
    <td>Gets or sets the mapping name used to retrieve the task predecessor string (for example &quot;4FS+2D,5SS&quot;).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone" aria-label="View Milestone property in API reference">Milestone</a></td>
    <td>string?</td>
    <td>Gets or sets the mapping name used to retrieve whether the task is a milestone.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Manual" aria-label="View Manual property in API reference">Manual</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that marks a task as manually scheduled.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate" aria-label="View BaseLineStartDate property in API reference">BaseLineStartDate</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the baseline start date of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate" aria-label="View BaseLineEndDate property in API reference">BaseLineEndDate</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the baseline end date of each task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Indicators" aria-label="View Indicators property in API reference">Indicators</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the data source property that holds the indicators of each task.</td>
</tr>
</table>


### GanttEditSettings

Configures editing. Set it to the `EditSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowEditing" aria-label="View AllowEditing property in API reference">AllowEditing</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the grid cells (task name, start date, end date, duration, progress, predecessor) can be edited.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowTaskbarEditing" aria-label="View AllowTaskbarEditing property in API reference">AllowTaskbarEditing</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether chart interaction editing (taskbar drag, resize, progress resize and dependency edits) is enabled.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowAdding" aria-label="View AllowAdding property in API reference">AllowAdding</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether new records can be added to the Gantt chart.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowDeleting" aria-label="View AllowDeleting property in API reference">AllowDeleting</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the user is allowed to delete items from the Gantt chart.</td>
</tr>
</table>


### GanttSelectionSettings

Configures selection. Set it to the `GanttSelectionSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionMode" aria-label="View SelectionMode property in API reference">SelectionMode</a></td>
    <td>TreeGridSelectionMode</td>
    <td>Gets or sets how many tasks can be selected.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionType" aria-label="View SelectionType property in API reference">SelectionType</a></td>
    <td>TreeGridSelectionUnit</td>
    <td>Gets or sets the selection unit forwarded to the grid.</td>
</tr>
</table>


### GanttSortSettings

Configures sorting. Set it to the `SortSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_AllowUnSort" aria-label="View AllowUnSort property in API reference">AllowUnSort</a></td>
    <td>bool</td>
    <td>Gets or sets whether a header tap can cycle a column back to the unsorted state (Ascending, Descending, Unsorted).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_Columns" aria-label="View Columns property in API reference">Columns</a></td>
    <td>SortColumnDescriptionCollection</td>
    <td>Gets or sets the sort descriptors.</td>
</tr>
</table>


### GanttSplitterSettings

Configures the splitter between the grid and the chart. Set it to the `SplitterSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_Position" aria-label="View Position property in API reference">Position</a></td>
    <td>string</td>
    <td>Gets or sets the width of the TreeGrid pane, as a pixel value (for example &quot;300&quot;) or a percentage of the available width (for example &quot;30%&quot;).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_ColumnIndex" aria-label="View ColumnIndex property in API reference">ColumnIndex</a></td>
    <td>int</td>
    <td>Gets or sets the index of the visible TreeGrid column, in display order, after which the splitter is positioned.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_View" aria-label="View View property in API reference">View</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html" aria-label="View GanttSplitterView type in API reference">GanttSplitterView</a></td>
    <td>Gets or sets the predefined splitter layout.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_MinimumPosition" aria-label="View MinimumPosition property in API reference">MinimumPosition</a></td>
    <td>double</td>
    <td>Gets or sets the minimum width of the TreeGrid pane in device-independent units.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_MaximumPosition" aria-label="View MaximumPosition property in API reference">MaximumPosition</a></td>
    <td>double</td>
    <td>Gets or sets the maximum width of the TreeGrid pane in device-independent units.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_AllowResize" aria-label="View AllowResize property in API reference">AllowResize</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether the user can drag the splitter.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_SeparatorSize" aria-label="View SeparatorSize property in API reference">SeparatorSize</a></td>
    <td>double</td>
    <td>Gets or sets the thickness of the separator.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_SeparatorBackground" aria-label="View SeparatorBackground property in API reference">SeparatorBackground</a></td>
    <td>Brush?</td>
    <td>Gets or sets the background of the separator.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_ResizeIconColor" aria-label="View ResizeIconColor property in API reference">ResizeIconColor</a></td>
    <td>Color?</td>
    <td>Gets or sets the color of the drag indicator.</td>
</tr>
</table>


### GanttTimelineSettings

Configures the timeline. Set it to the `TimelineSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TopTier" aria-label="View TopTier property in API reference">TopTier</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html" aria-label="View GanttTimelineTierSettings type in API reference">GanttTimelineTierSettings</a></td>
    <td>Gets or sets the top (grouping) timeline tier.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BottomTier" aria-label="View BottomTier property in API reference">BottomTier</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html" aria-label="View GanttTimelineTierSettings type in API reference">GanttTimelineTierSettings</a></td>
    <td>Gets or sets the bottom timeline tier.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_Background" aria-label="View Background property in API reference">Background</a></td>
    <td>Brush</td>
    <td>Gets or sets the background of the timeline area.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderBrush" aria-label="View BorderBrush property in API reference">BorderBrush</a></td>
    <td>Brush</td>
    <td>Gets or sets the border brush of the timeline area.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderThickness" aria-label="View BorderThickness property in API reference">BorderThickness</a></td>
    <td>Thickness</td>
    <td>Gets or sets the border thickness of the timeline area.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_NonWorkingDayBackground" aria-label="View NonWorkingDayBackground property in API reference">NonWorkingDayBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the background used to highlight non-working days.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayBackground" aria-label="View HolidayBackground property in API reference">HolidayBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the background used to highlight holidays.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLineColor" aria-label="View EventMarkerLineColor property in API reference">EventMarkerLineColor</a></td>
    <td>Brush</td>
    <td>Gets or sets the default color of event marker lines.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelBackground" aria-label="View EventMarkerLabelBackground property in API reference">EventMarkerLabelBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the default background of event marker labels and arrow tips.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelTextColor" aria-label="View EventMarkerLabelTextColor property in API reference">EventMarkerLabelTextColor</a></td>
    <td>Brush</td>
    <td>Gets or sets the default text color of event marker labels.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_IndicatorTextColor" aria-label="View IndicatorTextColor property in API reference">IndicatorTextColor</a></td>
    <td>Brush</td>
    <td>Gets or sets the text color of indicator names.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayLabelTextColor" aria-label="View HolidayLabelTextColor property in API reference">HolidayLabelTextColor</a></td>
    <td>Brush</td>
    <td>Gets or sets the holiday label text color.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TimelineTextStyle" aria-label="View TimelineTextStyle property in API reference">TimelineTextStyle</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="View GanttTextStyle type in API reference">GanttTextStyle</a></td>
    <td>Gets or sets the text style used for timeline header labels.</td>
</tr>
</table>


### GanttTimelineTierSettings

Configures one tier of the timeline header. Used by `TopTier` and `BottomTier`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Mode" aria-label="View Mode property in API reference">Mode</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html" aria-label="View TimelineViewMode type in API reference">TimelineViewMode</a></td>
    <td>Gets or sets the unit of time this tier represents.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Count" aria-label="View Count property in API reference">Count</a></td>
    <td>int</td>
    <td>Gets or sets the number of Mode units each cell of this tier spans.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Format" aria-label="View Format property in API reference">Format</a></td>
    <td>string?</td>
    <td>Gets or sets the .NET date and time format string used to label this tier&#x27;s cells.</td>
</tr>
</table>


### GanttParentNodeSettings

Configures parent task bars. Set it to the `ParentNodeSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_TaskBarBackground" aria-label="View TaskBarBackground property in API reference">TaskBarBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ProgressBackground" aria-label="View ProgressBackground property in API reference">ProgressBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill the progress portion of task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ManualParentMarkerBackground" aria-label="View ManualParentMarkerBackground property in API reference">ManualParentMarkerBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used for the pin heads and line of a manually scheduled parent task.</td>
</tr>
</table>


### GanttChildNodeSettings

Configures child task bars. Set it to the `ChildNodeSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_TaskBarBackground" aria-label="View TaskBarBackground property in API reference">TaskBarBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ProgressBackground" aria-label="View ProgressBackground property in API reference">ProgressBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the brush used to fill the progress portion of task bars.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ManualTaskBarBackground" aria-label="View ManualTaskBarBackground property in API reference">ManualTaskBarBackground</a></td>
    <td>Brush</td>
    <td>Gets or sets the color of manually scheduled task bars; the progress uses it as is and the bar uses it at 50% opacity.</td>
</tr>
</table>


### GanttLabelSettings

Configures the labels around task bars. Set it to the `LabelSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabel" aria-label="View LeftLabel property in API reference">LeftLabel</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the task data property shown before the task bar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabel" aria-label="View RightLabel property in API reference">RightLabel</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the task data property shown after the task bar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabel" aria-label="View TaskLabel property in API reference">TaskLabel</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the task data property shown inside the task bar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabelTextStyle" aria-label="View LeftLabelTextStyle property in API reference">LeftLabelTextStyle</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="View GanttTextStyle type in API reference">GanttTextStyle</a></td>
    <td>Gets or sets the text style of the label shown before the task bar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabelTextStyle" aria-label="View RightLabelTextStyle property in API reference">RightLabelTextStyle</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="View GanttTextStyle type in API reference">GanttTextStyle</a></td>
    <td>Gets or sets the text style of the label shown after the task bar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabelTextStyle" aria-label="View TaskLabelTextStyle property in API reference">TaskLabelTextStyle</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html" aria-label="View GanttTextStyle type in API reference">GanttTextStyle</a></td>
    <td>Gets or sets the text style of the label shown inside the task bar.</td>
</tr>
</table>


### GanttTextStyle

Defines the text style of labels.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontSize" aria-label="View FontSize property in API reference">FontSize</a></td>
    <td>double</td>
    <td>Gets or sets the font size used for timeline header text.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontFamily" aria-label="View FontFamily property in API reference">FontFamily</a></td>
    <td>string</td>
    <td>Gets or sets the font family used for timeline header text.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontAttributes" aria-label="View FontAttributes property in API reference">FontAttributes</a></td>
    <td>FontAttributes</td>
    <td>Gets or sets the font attributes used for timeline header text.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_TextColor" aria-label="View TextColor property in API reference">TextColor</a></td>
    <td>Color</td>
    <td>Gets or sets the text color for the gantt.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontAutoScalingEnabled" aria-label="View FontAutoScalingEnabled property in API reference">FontAutoScalingEnabled</a></td>
    <td>bool</td>
    <td>Gets or sets a value indicating whether or not the font of the control should scale automatically according to the operating system settings.</td>
</tr>
</table>


### GanttEventMarker

Represents a vertical event marker. Add it to the `EventMarkers` collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Day" aria-label="View Day property in API reference">Day</a></td>
    <td>DateTime</td>
    <td>Gets or sets the day of the marker.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Label" aria-label="View Label property in API reference">Label</a></td>
    <td>string?</td>
    <td>Gets or sets the label text.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Top" aria-label="View Top property in API reference">Top</a></td>
    <td>double?</td>
    <td>Gets or sets the vertical offset of the label from the top of the chart content, in device-independent units.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_StrokeColor" aria-label="View StrokeColor property in API reference">StrokeColor</a></td>
    <td>Color?</td>
    <td>Gets or sets the color of the marker line.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_LabelBackgroundColor" aria-label="View LabelBackgroundColor property in API reference">LabelBackgroundColor</a></td>
    <td>Color?</td>
    <td>Gets or sets the background color of the label.</td>
</tr>
</table>


### GanttIndicator

Represents a date indicator of a task. Supplied through the `Indicators` task field.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html#Syncfusion_Maui_Gantt_GanttIndicator_Date" aria-label="View Date property in API reference">Date</a></td>
    <td>DateTime</td>
    <td>Gets or sets the date at which the indicator is drawn.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html#Syncfusion_Maui_Gantt_GanttIndicator_Name" aria-label="View Name property in API reference">Name</a></td>
    <td>string?</td>
    <td>Gets or sets the name of the indicator.</td>
</tr>
</table>


### GanttHoliday

Represents a holiday. Add it to the `Holidays` collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_From" aria-label="View From property in API reference">From</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the first day of the holiday.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_To" aria-label="View To property in API reference">To</a></td>
    <td>DateTime?</td>
    <td>Gets or sets the last day of the holiday (inclusive).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_Label" aria-label="View Label property in API reference">Label</a></td>
    <td>string</td>
    <td>Gets or sets the label displayed for the holiday.</td>
</tr>
</table>


### GanttDayWorkingTime

Represents a working time range of a day. Add it to the `DayWorkingTimeCollection`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html#Syncfusion_Maui_Gantt_GanttDayWorkingTime_From" aria-label="View From property in API reference">From</a></td>
    <td>double</td>
    <td>Gets or sets the start of the range in hours (0-24).</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html#Syncfusion_Maui_Gantt_GanttDayWorkingTime_To" aria-label="View To property in API reference">To</a></td>
    <td>double</td>
    <td>Gets or sets the end of the range in hours (0-24).</td>
</tr>
</table>


### GanttRowTaskModel

A read-only snapshot of the state and chart geometry of one task row, returned by `GetRowTaskModel`. The snapshot is not updated after it is taken.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_IsExpanded" aria-label="View IsExpanded property in API reference">IsExpanded</a></td>
    <td>bool</td>
    <td>Gets a value indicating whether the task is expanded.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Level" aria-label="View Level property in API reference">Level</a></td>
    <td>int</td>
    <td>Gets the hierarchy level of the task. Root tasks are level 0.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_RowIndex" aria-label="View RowIndex property in API reference">RowIndex</a></td>
    <td>int</td>
    <td>Gets the zero-based row index of the task, or -1 when the task is not visible.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Left" aria-label="View Left property in API reference">Left</a></td>
    <td>double</td>
    <td>Gets the left coordinate of the taskbar in the chart.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Width" aria-label="View Width property in API reference">Width</a></td>
    <td>double</td>
    <td>Gets the width of the taskbar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_ProgressWidth" aria-label="View ProgressWidth property in API reference">ProgressWidth</a></td>
    <td>double</td>
    <td>Gets the width of the progress fill within the taskbar.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Dependencies" aria-label="View Dependencies property in API reference">Dependencies</a></td>
    <td>IReadOnlyList&lt;GanttDependencyModel&gt;</td>
    <td>Gets the dependencies in which the task is the predecessor or the successor.</td>
</tr>
</table>


### GanttDependencyModel

Describes one predecessor-to-successor dependency of a task, as returned in `GanttRowTaskModel.Dependencies`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html)

<table>
<tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_PredecessorTaskId" aria-label="View PredecessorTaskId property in API reference">PredecessorTaskId</a></td>
    <td>int</td>
    <td>Gets the identifier of the predecessor task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_SuccessorTaskId" aria-label="View SuccessorTaskId property in API reference">SuccessorTaskId</a></td>
    <td>int</td>
    <td>Gets the identifier of the successor task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_Type" aria-label="View Type property in API reference">Type</a></td>
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html" aria-label="GanttDependencyType API reference">GanttDependencyType</a></td>
    <td>Gets the dependency relationship type.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_Offset" aria-label="View Offset property in API reference">Offset</a></td>
    <td>double</td>
    <td>Gets the lag in working days (positive or negative).</td>
</tr>
</table>


### GanttColumn

Represents a grid column. Add it to the `Columns` collection. `GanttColumn` inherits from `TreeGridColumn` and adds no members of its own. See `Columns` for the column properties that you can use.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttColumn.html)

## Enumerations

### GanttScheduleMode

Defines how task dates are scheduled (`TaskMode`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Auto" aria-label="Auto API reference">Auto</a></td>
    <td>The scheduler owns task dates.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Manual" aria-label="Manual API reference">Manual</a></td>
    <td>Task dates from the data source are used as supplied and the calendar is skipped.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Custom" aria-label="Custom API reference">Custom</a></td>
    <td>The mode is chosen per task through Manual.</td>
</tr>
</table>


### GanttDependencyType

Defines the dependency types (`DependencyTypes`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_FS" aria-label="FS API reference">FS</a></td>
    <td>Finish-to-Start: the successor starts after the predecessor finishes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_SS" aria-label="SS API reference">SS</a></td>
    <td>Start-to-Start: the successor starts after the predecessor starts.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_FF" aria-label="FF API reference">FF</a></td>
    <td>Finish-to-Finish: the successor finishes after the predecessor finishes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_SF" aria-label="SF API reference">SF</a></td>
    <td>Start-to-Finish: the successor finishes after the predecessor starts.</td>
</tr>
</table>


### TimelineViewMode

Defines the unit of a timeline tier (`GanttTimelineTierSettings.Mode`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_None" aria-label="None API reference">None</a></td>
    <td>No tier.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Minutes" aria-label="Minutes API reference">Minutes</a></td>
    <td>Each cell represents a number of minutes.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Hour" aria-label="Hour API reference">Hour</a></td>
    <td>Each cell represents a number of hours.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Day" aria-label="Day API reference">Day</a></td>
    <td>Each cell represents a number of days.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Week" aria-label="Week API reference">Week</a></td>
    <td>Each cell represents a number of weeks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Month" aria-label="Month API reference">Month</a></td>
    <td>Each cell represents a number of months.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Year" aria-label="Year API reference">Year</a></td>
    <td>Each cell represents a number of years.</td>
</tr>
</table>


### GridLine

Defines the grid lines that are shown (`GridLines`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Horizontal" aria-label="Horizontal API reference">Horizontal</a></td>
    <td>Shows only horizontal row separators.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Vertical" aria-label="Vertical API reference">Vertical</a></td>
    <td>Shows only vertical separators.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Both" aria-label="Both API reference">Both</a></td>
    <td>Shows both horizontal and vertical separators.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_None" aria-label="None API reference">None</a></td>
    <td>Shows no grid lines.</td>
</tr>
</table>


### RowPosition

Defines where a new task is inserted (`AddRecordAsync`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Top" aria-label="Top API reference">Top</a></td>
    <td>Inserts the record at the top of all rows.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Bottom" aria-label="Bottom API reference">Bottom</a></td>
    <td>Inserts the record at the bottom of all rows.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Above" aria-label="Above API reference">Above</a></td>
    <td>Inserts the record as a sibling directly above the reference task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Below" aria-label="Below API reference">Below</a></td>
    <td>Inserts the record as a sibling directly below the reference task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Child" aria-label="Child API reference">Child</a></td>
    <td>Inserts the record as the last child of the reference task.</td>
</tr>
</table>


### GanttSplitterView

Defines which panes are shown (`GanttSplitterSettings.View`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Default" aria-label="Default API reference">Default</a></td>
    <td>Uses the configured ColumnIndex or Position.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Grid" aria-label="Grid API reference">Grid</a></td>
    <td>Gives the maximum space to the TreeGrid pane by collapsing the timeline pane.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Chart" aria-label="Chart API reference">Chart</a></td>
    <td>Gives the maximum space to the timeline pane by collapsing the TreeGrid pane.</td>
</tr>
</table>


### GanttToolbarItems

Defines the built-in toolbar items (`EnableItems`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_None" aria-label="None API reference">None</a></td>
    <td>Specifies that no toolbar items are displayed.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Add" aria-label="Add API reference">Add</a></td>
    <td>Displays the Add toolbar item used to create a new task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Edit" aria-label="Edit API reference">Edit</a></td>
    <td>Displays the Edit toolbar item used to edit the selected task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Delete" aria-label="Delete API reference">Delete</a></td>
    <td>Displays the Delete toolbar item used to remove the selected task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_ExpandAll" aria-label="ExpandAll API reference">ExpandAll</a></td>
    <td>Displays the Expand All toolbar item used to expand all tasks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_CollapseAll" aria-label="CollapseAll API reference">CollapseAll</a></td>
    <td>Displays the Collapse All toolbar item used to collapse all tasks.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Indent" aria-label="Indent API reference">Indent</a></td>
    <td>Displays the Indent toolbar item used to indent the selected task one level under its previous sibling.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Outdent" aria-label="Outdent API reference">Outdent</a></td>
    <td>Displays the Outdent toolbar item used to promote the selected task one level up in the task hierarchy.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Update" aria-label="Update API reference">Update</a></td>
    <td>Displays the Update toolbar item that commits the current edit.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Cancel" aria-label="Cancel API reference">Cancel</a></td>
    <td>Displays the Cancel toolbar item that abandons the current edit.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_All" aria-label="All API reference">All</a></td>
    <td>Displays all available toolbar items.</td>
</tr>
</table>


### CloseAction

Defines how the task dialog was closed (`GanttDialogCloseEventArgs.CloseBy`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Icon" aria-label="Icon API reference">Icon</a></td>
    <td>Closed with the close icon.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Cancel" aria-label="Cancel API reference">Cancel</a></td>
    <td>Closed with the Cancel button.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Escape" aria-label="Escape API reference">Escape</a></td>
    <td>Closed with the Escape key.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Save" aria-label="Save API reference">Save</a></td>
    <td>Closed with the Save button.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Enter" aria-label="Enter API reference">Enter</a></td>
    <td>Closed with the Enter key.</td>
</tr>
</table>


### DialogType

Defines the type of the task dialog (`GanttDialogCloseEventArgs.DialogType`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html)

<table>
<tr>
    <th>Value</th>
    <th>Description</th>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html#Syncfusion_Maui_Gantt_DialogType_Add" aria-label="Add API reference">Add</a></td>
    <td>Dialog used to add a task.</td>
</tr>
<tr valign="top">
    <td><a href="https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html#Syncfusion_Maui_Gantt_DialogType_Edit" aria-label="Edit API reference">Edit</a></td>
    <td>Dialog used to edit a task.</td>
</tr>
</table>

