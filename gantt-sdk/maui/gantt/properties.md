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

| Name | Type | Description |
| --- | --- | --- |
| [GridLines](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GridLines) | [GridLine](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html) | Gets or sets which grid lines are displayed in the tree grid and the chart. |
| [BaselineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_BaselineColor) | Brush | Gets or sets the color of the baseline bar drawn under task bars when RenderBaseline is enabled. |
| [RenderBaseline](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RenderBaseline) | bool | Gets or sets a value indicating whether baselines are rendered under task bars. |
| [ChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ChildNodeSettings) | [GanttChildNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html) | Gets or sets the settings used to render child nodes. |
| [ParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ParentNodeSettings) | [GanttParentNodeSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html) | Gets or sets the settings used to render parent nodes. |
| [LabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_LabelSettings) | [GanttLabelSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html) | Gets or sets the settings of the labels shown before, after and inside task bars. |
| [ShowHolidays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ShowHolidays) | bool | Gets or sets a value indicating whether holidays are displayed. |
| [ConnectorLineBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineBackground) | Brush | Gets or sets the brush used to draw the dependency connector lines. |
| [DataSource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DataSource) | IEnumerable? | Gets or sets the collection of task records bound to the control. |
| [GanttTaskFields](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttTaskFields) | [GanttTaskFields?](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html) | Gets or sets the mapping that resolves task property names from the data source. |
| [SplitterSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SplitterSettings) | [GanttSplitterSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html) | Gets or sets the options that configure the splitter between the TreeGrid and the timeline: position, column-based position, view, size limits, resize permission and appearance. |
| [EditSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EditSettings) | [GanttEditSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html) | Gets or sets the editing options: grid editing (AllowEditing) and chart interaction editing (AllowTaskbarEditing). |
| [TimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TimelineSettings) | [GanttTimelineSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html) | Gets or sets the timeline appearance and type settings. |
| [StartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_StartDate) | DateTime? | Gets or sets the explicit timeline start date, or null to derive it from the tasks. |
| [EndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EndDate) | DateTime? | Gets or sets the explicit timeline end date, or null to derive it from the tasks. |
| [RowHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RowHeight) | double | Gets or sets the height of each task row in pixels. |
| [DayWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWidth) | double | Gets or sets the pixel width of a single day on the timeline. |
| [TaskBarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskBarBackground) | Brush | Gets or sets the brush used to fill task bars. |
| [ProgressBarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProgressBarBackground) | Brush | Gets or sets the brush used to fill the progress portion of task bars. |
| [Toolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Toolbar) | ObservableCollection&lt;object&gt; | Gets or sets the toolbar entries, rendered in collection order. |
| [EventMarkers](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EventMarkers) | ObservableCollection&lt;GanttEventMarker&gt; | Gets or sets the event markers, drawn as vertical lines with labels at their days. |
| [Columns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Columns) | ObservableCollection&lt;GanttColumn&gt; | Gets the collection of user-defined grid columns. |
| [AutoGenerateColumnsMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoGenerateColumnsMode) | AutoGenerateColumnsMode | Gets or sets the mode that determines how grid columns are automatically generated from the data source. |
| [AllowResizing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowResizing) | bool | Gets or sets a value indicating whether grid columns can be resized by dragging their header edges. |
| [AllowReordering](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowReordering) | bool | Gets or sets a value indicating whether grid columns can be reordered by dragging their headers. |
| [FrozenColumns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_FrozenColumns) | int | Gets or sets the number of grid columns to freeze on the left edge of the grid pane. |
| [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) | [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html) | Gets or sets the object that groups every Gantt event. |
| [AllowSelection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSelection) | bool | Gets or sets a value indicating whether tasks can be selected. |
| [SelectedRowIndex](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectedRowIndex) | int | Gets or sets the zero-based index of the row that is selected when the control loads, in the current display order. |
| [CollapseAllParentTasks](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllParentTasks) | bool | Gets or sets a value indicating whether the parent tasks are collapsed when the data is loaded, so only the root rows are visible. |
| [DateFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DateFormat) | string | Gets or sets the date format used by the date columns of the grid and by date values shown in task labels, for example &quot;MM/dd/yyyy&quot;. |
| [ProjectStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectStartDate) | DateTime? | Gets or sets the first date of the visible project timeline. |
| [ProjectEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ProjectEndDate) | DateTime? | Gets or sets the last date of the visible project timeline. |
| [AutoCalculateDateScheduling](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoCalculateDateScheduling) | bool | Gets or sets a value indicating whether the missing value among the start date, end date and duration of a task is calculated from the other two. |
| [DependencyTypes](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DependencyTypes) | IList&lt;GanttDependencyType&gt; | Gets or sets the relationship types that can be used for dependencies. |
| [ConnectorLineWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConnectorLineWidth) | int | Gets or sets the width, in pixels, of the dependency connector lines. |
| [TaskbarHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskbarHeight) | int? | Gets or sets the height, in pixels, of the taskbars. |
| [ScrollToTaskbarOnClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarOnClick) | bool | Gets or sets a value indicating whether selecting a row scrolls the chart horizontally so that the taskbar of that row comes into view. |
| [AllowRowDragAndDrop](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowRowDragAndDrop) | bool | Gets or sets a value indicating whether task rows can be reordered and moved to a different parent task by dragging them in the grid pane. |
| [EnablePredecessorValidation](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnablePredecessorValidation) | bool | Gets or sets a value indicating whether predecessor relationships are validated and drive task scheduling. |
| [AutoUpdatePredecessorOffset](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AutoUpdatePredecessorOffset) | bool | Gets or sets a value indicating whether the offsets of the edited task&#x27;s incoming predecessor tokens are rewritten when its scheduling values change. |
| [ValidateManualTasksOnLinking](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ValidateManualTasksOnLinking) | bool | Gets or sets a value indicating whether manually scheduled tasks (including manual parents) take part in predecessor validation and predecessor scheduling. |
| [TaskMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_TaskMode) | [GanttScheduleMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html) | Gets or sets how task dates are scheduled. |
| [IncludeWeekend](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IncludeWeekend) | bool | Gets or sets a value indicating whether every day outside WorkWeek becomes a working day (holidays excepted). |
| [HighlightWeekends](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_HighlightWeekends) | bool | Gets or sets a value indicating whether the timeline highlights days that are outside WorkWeek and are not holidays. |
| [DayWorkingTimeCollection](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DayWorkingTimeCollection) | ObservableCollection&lt;GanttDayWorkingTime&gt; | Gets or sets the working time ranges of a day. |
| [WorkWeek](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_WorkWeek) | IList&lt;DayOfWeek&gt; | Gets or sets the days of the work week. |
| [Holidays](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_Holidays) | ObservableCollection&lt;GanttHoliday&gt; | Gets or sets the holidays. |
| [GanttSelectionSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttSelectionSettings) | [GanttSelectionSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html) | Gets or sets the selection options (SelectionMode and SelectionType). |
| [AllowSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowSorting) | bool | Gets or sets whether header taps (and Columns) sort by a single column. |
| [AllowMultiSorting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AllowMultiSorting) | bool | Gets or sets whether several columns can be sorted at once. |
| [SortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SortSettings) | [GanttSortSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html) | Gets or sets the sort options. |


### Methods

| Name | Returns and parameters | Description |
| --- | --- | --- |
| [ExpandAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAll) | void () | Expands every task node in the task hierarchy. |
| [CollapseAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAll) | void () | Collapses every expandable task node in the task hierarchy. |
| [ExpandNode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandNode) | void (object task) | Expands the task node bound to the supplied record. |
| [CollapseNode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseNode) | void (object task) | Collapses the task node bound to the supplied record. |
| [ExpandAllAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandAllAsync) | Task () | Expands every task node. |
| [CollapseAllAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseAllAsync) | Task () | Collapses every expandable task node. |
| [ExpandByKeyAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ExpandByKeyAsync) | Task (object key) | Expands the task with the given id. |
| [CollapseByKeyAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CollapseByKeyAsync) | Task (object key) | Collapses the task with the given id. |
| [ClearSelectionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ClearSelectionAsync) | Task () | Clears the selection in the grid and the chart. |
| [SelectCellAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SelectCellAsync) | Task (object rowIndex, GanttColumn column) | Selects the cell of a task in a column. |
| [CancelEdit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_CancelEdit) | void () | Cancels the cell edit in progress and closes an open edit dialog without saving. |
| [GetSelectedRowCellIndexesAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRowCellIndexesAsync) | Task&lt;List&lt;ValueTuple&lt;int, int&gt;&gt;&gt; () | Gets the row and cell indexes of the selected cells. |
| [GetSelectedRecordsAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetSelectedRecordsAsync) | Task&lt;IList&lt;object&gt;&gt; () | Gets the bound records of the selected tasks. |
| [GetCurrentViewRecords](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetCurrentViewRecords) | IList&lt;object&gt; () | Gets the records of the tasks in view. |
| [AddPredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddPredecessor) | void (int taskId, string predecessor) | Adds a predecessor relationship to a task. |
| [UpdatePredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdatePredecessor) | void (int taskId, string predecessor) | Replaces the predecessors of a task. |
| [RemovePredecessor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RemovePredecessor) | void (int taskId) | Removes every predecessor of a task. |
| [ConvertToMilestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ConvertToMilestone) | void (string taskId) | Converts a task into a milestone with zero duration. |
| [AddRecordAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_AddRecordAsync) | Task (object record, int? rowIndex = null, RowPosition? position = null) | Adds a task record. |
| [DeleteRecordAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_DeleteRecordAsync) | Task (int? taskId = null) | Deletes a task with its children and the predecessor links that point to it. |
| [IndentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_IndentAsync) | Task () | Indents the selected task under its previous sibling. |
| [OutdentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OutdentAsync) | Task () | Promotes the selected task one level up. |
| [UpdateRecordByIDAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateRecordByIDAsync) | Task (object record) | Updates the stored task that has the same id as record with the mapped values (name, dates, milestone flag, progress and predecessors) of record. |
| [GetTaskByID](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetTaskByID) | object (string taskId) | Gets the bound record of a task. |
| [GetRowTaskModel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GetRowTaskModel) | GanttRowTaskModel (object task) | Gets a snapshot of the runtime state of a task. |
| [RefreshAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_RefreshAsync) | Task () | Re-renders the Gantt as on the initial load from the data source: every task is expanded, the selection and any edit in progress are discarded, and the chart scrolls back to the origin. |
| [UpdateProjectDates](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_UpdateProjectDates) | void (DateTime? startDate, DateTime? endDate) | Sets the project start and end dates and regenerates the timeline. |
| [ScrollToTimelineAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTimelineAsync) | Task (DateTime timelineDate) | Scrolls the chart horizontally so a date is in view. |
| [ScrollToTaskbarAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_ScrollToTaskbarAsync) | Task (int taskId) | Scrolls the chart so the taskbar of a task is in view, expanding collapsed parents first. |
| [SetSplitterPositionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync) | Task (string position) | Sets the width of the grid pane as a size string, for example &quot;30%&quot; or &quot;250&quot;. |
| [SetSplitterPositionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync) | Task (int columnIndex) | Places the splitter at the right edge of a grid column. |
| [SetSplitterPositionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_SetSplitterPositionAsync) | Task (GanttSplitterView view) | Shows the grid only, the chart only, or both. |
| [EnableItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_EnableItems) | void (List&lt;GanttToolbarItems&gt; items, bool isEnable) | Disables or re-enables built-in toolbar items. |
| [OpenAddDialogAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenAddDialogAsync) | Task () | Opens the add task dialog. |
| [OpenEditDialogAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_OpenEditDialogAsync) | Task (int? taskId = null) | Selects a task and opens the edit dialog for it. |


## Events

The events of the Gantt are grouped in the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html) class. Access them through the [GanttEvents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.SfGantt.html#Syncfusion_Maui_Gantt_SfGantt_GanttEvents) property of `SfGantt`. See [Events](https://help.syncfusion.com/gantt-sdk/maui/gantt/events) for details and samples.

| Name | Type | Description |
| --- | --- | --- |
| [RowSelecting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelecting) | EventHandler&lt;TreeGridSelectionChangingEventArgs&gt; | Occurs before the selected tasks change. |
| [RowSelected](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowSelected) | EventHandler&lt;TreeGridSelectionChangedEventArgs&gt; | Occurs after the selected tasks changed. |
| [SplitterCreated](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterCreated) | EventHandler | Occurs once after the splitter is created, following Loading. |
| [SplitterResizeStarted](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizeStarted) | EventHandler&lt;GridSplitterResizeStartedEventArgs&gt; | Occurs when a splitter resize starts. |
| [SplitterResizing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResizing) | EventHandler&lt;GridSplitterResizingEventArgs&gt; | Occurs while the splitter is being resized. |
| [SplitterResized](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_SplitterResized) | EventHandler&lt;GridSplitterResizeEndedEventArgs&gt; | Occurs when a splitter resize ends. |
| [TaskConnectorChanging](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanging) | EventHandler&lt;[TaskConnectorChangeEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangeEventArgs.html)&gt; | Occurs before a dependency change is committed. |
| [TaskConnectorChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskConnectorChanged) | EventHandler&lt;[TaskConnectorChangedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskConnectorChangedEventArgs.html)&gt; | Occurs after a dependency change was committed. |
| [Loading](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Loading) | EventHandler | Occurs once before the Gantt first builds its tasks and layout. |
| [Created](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Created) | EventHandler | Occurs once after the first layout has been rendered. |
| [DataBound](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DataBound) | EventHandler | Occurs after task data is processed and rendered. |
| [Destroyed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Destroyed) | EventHandler | Occurs when the handler is detached and the control is being disposed. |
| [CellEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_CellEditing) | EventHandler&lt;TreeGridCurrentCellBeginEditEventArgs&gt; | Occurs before a cell enters edit mode. |
| [EndEdit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_EndEdit) | EventHandler&lt;[TaskbarEditedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html)&gt; | Occurs after an edit from a cell or the dialog was successfully committed. |
| [DialogOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpening) | EventHandler&lt;[GanttDialogOpenEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenEventArgs.html)&gt; | Occurs before the edit dialog opens. |
| [DialogOpened](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogOpened) | EventHandler&lt;[GanttDialogOpenedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogOpenedEventArgs.html)&gt; | Occurs after the edit dialog has opened. |
| [DialogClosing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_DialogClosing) | EventHandler&lt;[GanttDialogCloseEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDialogCloseEventArgs.html)&gt; | Occurs before the edit dialog closes. |
| [OnToolbarClick](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_OnToolbarClick) | EventHandler&lt;ToolbarTappedEventArgs&gt; | Occurs when a custom SfToolbarItem in Toolbar is tapped. |
| [Expanding](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanding) | EventHandler&lt;TreeGridNodeExpandingEventArgs&gt; | Occurs before a task node expands. |
| [Expanded](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Expanded) | EventHandler&lt;TreeGridNodeExpandedEventArgs&gt; | Occurs after a task node expanded and the visible task collection has been refreshed. |
| [Collapsing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsing) | EventHandler&lt;TreeGridNodeCollapsingEventArgs&gt; | Occurs before a task node collapses. |
| [Collapsed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_Collapsed) | EventHandler&lt;TreeGridNodeCollapsedEventArgs&gt; | Occurs after a task node collapsed and the visible task collection has been refreshed. |
| [TaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEditing) | EventHandler&lt;[TaskbarEditingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditingEventArgs.html)&gt; | Occurs before a taskbar interaction (drag, resize, progress edit) begins. |
| [TaskbarEdited](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_TaskbarEdited) | EventHandler&lt;[TaskbarEditedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TaskbarEditedEventArgs.html)&gt; | Occurs after a taskbar interaction (drag, resize, progress edit) has been committed to the data source. |
| [RowDragStarting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDragStarting) | EventHandler&lt;[RowDragStartingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDragStartingEventArgs.html)&gt; | Occurs before a row drag begins. |
| [RowDropping](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropping) | EventHandler&lt;[RowDroppingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppingEventArgs.html)&gt; | Occurs before dragged rows are dropped on a target row. |
| [RowDropped](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEvents.html#Syncfusion_Maui_Gantt_GanttEvents_RowDropped) | EventHandler&lt;[RowDroppedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowDroppedEventArgs.html)&gt; | Occurs after the dragged rows were dropped and the hierarchy, grid and chart were synchronized. |


## Settings and model classes

### GanttTaskFields

Maps the properties of a task class to the Gantt task fields.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html)

| Name | Type | Description |
| --- | --- | --- |
| [Id](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Id) | new string? | Gets or sets the name of the data source property that holds the unique identifier of each task. |
| [Name](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Name) | string? | Gets or sets the name of the data source property that holds the name of each task. |
| [StartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_StartDate) | string? | Gets or sets the name of the data source property that holds the start date of each task. |
| [EndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_EndDate) | string? | Gets or sets the name of the data source property that holds the end date of each task. |
| [Duration](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Duration) | string? | Gets or sets the name of the data source property that holds the duration of each task. |
| [Progress](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Progress) | string? | Gets or sets the name of the data source property that holds the progress (0-100) of each task. |
| [ParentId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_ParentId) | string? | Gets or sets the name of the data source property that holds the parent task identifier used to generate the hierarchy from a flat, self-referential data source. |
| [Child](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Child) | string? | Gets or sets the name of the data source property that holds the child task collection of each task. |
| [Dependency](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Dependency) | string? | Gets or sets the mapping name used to retrieve the task predecessor string (for example &quot;4FS+2D,5SS&quot;). |
| [Milestone](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Milestone) | string? | Gets or sets the mapping name used to retrieve whether the task is a milestone. |
| [Manual](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Manual) | string? | Gets or sets the name of the data source property that marks a task as manually scheduled. |
| [BaseLineStartDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineStartDate) | string? | Gets or sets the name of the data source property that holds the baseline start date of each task. |
| [BaseLineEndDate](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_BaseLineEndDate) | string? | Gets or sets the name of the data source property that holds the baseline end date of each task. |
| [Indicators](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTaskFields.html#Syncfusion_Maui_Gantt_GanttTaskFields_Indicators) | string? | Gets or sets the name of the data source property that holds the indicators of each task. |


### GanttEditSettings

Configures editing. Set it to the `EditSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [AllowEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowEditing) | bool | Gets or sets a value indicating whether the grid cells (task name, start date, end date, duration, progress, predecessor) can be edited. |
| [AllowTaskbarEditing](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowTaskbarEditing) | bool | Gets or sets a value indicating whether chart interaction editing (taskbar drag, resize, progress resize and dependency edits) is enabled. |
| [AllowAdding](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowAdding) | bool | Gets or sets a value indicating whether new records can be added to the Gantt chart. |
| [AllowDeleting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEditSettings.html#Syncfusion_Maui_Gantt_GanttEditSettings_AllowDeleting) | bool | Gets or sets a value indicating whether the user is allowed to delete items from the Gantt chart. |


### GanttSelectionSettings

Configures selection. Set it to the `GanttSelectionSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [SelectionMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionMode) | TreeGridSelectionMode | Gets or sets how many tasks can be selected. |
| [SelectionType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSelectionSettings.html#Syncfusion_Maui_Gantt_GanttSelectionSettings_SelectionType) | TreeGridSelectionUnit | Gets or sets the selection unit forwarded to the grid. |


### GanttSortSettings

Configures sorting. Set it to the `SortSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [AllowUnSort](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_AllowUnSort) | bool | Gets or sets whether a header tap can cycle a column back to the unsorted state (Ascending, Descending, Unsorted). |
| [Columns](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSortSettings.html#Syncfusion_Maui_Gantt_GanttSortSettings_Columns) | SortColumnDescriptionCollection | Gets or sets the sort descriptors. |


### GanttSplitterSettings

Configures the splitter between the grid and the chart. Set it to the `SplitterSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [Position](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_Position) | string | Gets or sets the width of the TreeGrid pane, as a pixel value (for example &quot;300&quot;) or a percentage of the available width (for example &quot;30%&quot;). |
| [ColumnIndex](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_ColumnIndex) | int | Gets or sets the index of the visible TreeGrid column, in display order, after which the splitter is positioned. |
| [View](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_View) | [GanttSplitterView](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html) | Gets or sets the predefined splitter layout. |
| [MinimumPosition](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_MinimumPosition) | double | Gets or sets the minimum width of the TreeGrid pane in device-independent units. |
| [MaximumPosition](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_MaximumPosition) | double | Gets or sets the maximum width of the TreeGrid pane in device-independent units. |
| [AllowResize](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_AllowResize) | bool | Gets or sets a value indicating whether the user can drag the splitter. |
| [SeparatorSize](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_SeparatorSize) | double | Gets or sets the thickness of the separator. |
| [SeparatorBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_SeparatorBackground) | Brush? | Gets or sets the background of the separator. |
| [ResizeIconColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterSettings.html#Syncfusion_Maui_Gantt_GanttSplitterSettings_ResizeIconColor) | Color? | Gets or sets the color of the drag indicator. |


### GanttTimelineSettings

Configures the timeline. Set it to the `TimelineSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [TopTier](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TopTier) | [GanttTimelineTierSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html) | Gets or sets the top (grouping) timeline tier. |
| [BottomTier](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BottomTier) | [GanttTimelineTierSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html) | Gets or sets the bottom timeline tier. |
| [Background](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_Background) | Brush | Gets or sets the background of the timeline area. |
| [BorderBrush](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderBrush) | Brush | Gets or sets the border brush of the timeline area. |
| [BorderThickness](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_BorderThickness) | Thickness | Gets or sets the border thickness of the timeline area. |
| [NonWorkingDayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_NonWorkingDayBackground) | Brush | Gets or sets the background used to highlight non-working days. |
| [HolidayBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayBackground) | Brush | Gets or sets the background used to highlight holidays. |
| [EventMarkerLineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLineColor) | Brush | Gets or sets the default color of event marker lines. |
| [EventMarkerLabelBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelBackground) | Brush | Gets or sets the default background of event marker labels and arrow tips. |
| [EventMarkerLabelTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_EventMarkerLabelTextColor) | Brush | Gets or sets the default text color of event marker labels. |
| [IndicatorTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_IndicatorTextColor) | Brush | Gets or sets the text color of indicator names. |
| [HolidayLabelTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_HolidayLabelTextColor) | Brush | Gets or sets the holiday label text color. |
| [TimelineTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineSettings.html#Syncfusion_Maui_Gantt_GanttTimelineSettings_TimelineTextStyle) | [GanttTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html) | Gets or sets the text style used for timeline header labels. |


### GanttTimelineTierSettings

Configures one tier of the timeline header. Used by `TopTier` and `BottomTier`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [Mode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Mode) | [TimelineViewMode](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html) | Gets or sets the unit of time this tier represents. |
| [Count](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Count) | int | Gets or sets the number of Mode units each cell of this tier spans. |
| [Format](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTimelineTierSettings.html#Syncfusion_Maui_Gantt_GanttTimelineTierSettings_Format) | string? | Gets or sets the .NET date and time format string used to label this tier&#x27;s cells. |


### GanttParentNodeSettings

Configures parent task bars. Set it to the `ParentNodeSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [TaskBarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_TaskBarBackground) | Brush | Gets or sets the brush used to fill task bars. |
| [ProgressBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ProgressBackground) | Brush | Gets or sets the brush used to fill the progress portion of task bars. |
| [ManualParentMarkerBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttParentNodeSettings.html#Syncfusion_Maui_Gantt_GanttParentNodeSettings_ManualParentMarkerBackground) | Brush | Gets or sets the brush used for the pin heads and line of a manually scheduled parent task. |


### GanttChildNodeSettings

Configures child task bars. Set it to the `ChildNodeSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [TaskBarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_TaskBarBackground) | Brush | Gets or sets the brush used to fill task bars. |
| [ProgressBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ProgressBackground) | Brush | Gets or sets the brush used to fill the progress portion of task bars. |
| [ManualTaskBarBackground](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttChildNodeSettings.html#Syncfusion_Maui_Gantt_GanttChildNodeSettings_ManualTaskBarBackground) | Brush | Gets or sets the color of manually scheduled task bars; the progress uses it as is and the bar uses it at 50% opacity. |


### GanttLabelSettings

Configures the labels around task bars. Set it to the `LabelSettings` property.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html)

| Name | Type | Description |
| --- | --- | --- |
| [LeftLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabel) | string? | Gets or sets the name of the task data property shown before the task bar. |
| [RightLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabel) | string? | Gets or sets the name of the task data property shown after the task bar. |
| [TaskLabel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabel) | string? | Gets or sets the name of the task data property shown inside the task bar. |
| [LeftLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_LeftLabelTextStyle) | [GanttTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html) | Gets or sets the text style of the label shown before the task bar. |
| [RightLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_RightLabelTextStyle) | [GanttTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html) | Gets or sets the text style of the label shown after the task bar. |
| [TaskLabelTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttLabelSettings.html#Syncfusion_Maui_Gantt_GanttLabelSettings_TaskLabelTextStyle) | [GanttTextStyle](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html) | Gets or sets the text style of the label shown inside the task bar. |


### GanttTextStyle

Defines the text style of labels.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html)

| Name | Type | Description |
| --- | --- | --- |
| [FontSize](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontSize) | double | Gets or sets the font size used for timeline header text. |
| [FontFamily](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontFamily) | string | Gets or sets the font family used for timeline header text. |
| [FontAttributes](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontAttributes) | FontAttributes | Gets or sets the font attributes used for timeline header text. |
| [TextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_TextColor) | Color | Gets or sets the text color for the gantt. |
| [FontAutoScalingEnabled](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttTextStyle.html#Syncfusion_Maui_Gantt_GanttTextStyle_FontAutoScalingEnabled) | bool | Gets or sets a value indicating whether or not the font of the control should scale automatically according to the operating system settings. |


### GanttEventMarker

Represents a vertical event marker. Add it to the `EventMarkers` collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html)

| Name | Type | Description |
| --- | --- | --- |
| [Day](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Day) | DateTime | Gets or sets the day of the marker. |
| [Label](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Label) | string? | Gets or sets the label text. |
| [Top](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_Top) | double? | Gets or sets the vertical offset of the label from the top of the chart content, in device-independent units. |
| [StrokeColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_StrokeColor) | Color? | Gets or sets the color of the marker line. |
| [LabelBackgroundColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttEventMarker.html#Syncfusion_Maui_Gantt_GanttEventMarker_LabelBackgroundColor) | Color? | Gets or sets the background color of the label. |


### GanttIndicator

Represents a date indicator of a task. Supplied through the `Indicators` task field.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html)

| Name | Type | Description |
| --- | --- | --- |
| [Date](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html#Syncfusion_Maui_Gantt_GanttIndicator_Date) | DateTime | Gets or sets the date at which the indicator is drawn. |
| [Name](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttIndicator.html#Syncfusion_Maui_Gantt_GanttIndicator_Name) | string? | Gets or sets the name of the indicator. |


### GanttHoliday

Represents a holiday. Add it to the `Holidays` collection.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html)

| Name | Type | Description |
| --- | --- | --- |
| [From](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_From) | DateTime? | Gets or sets the first day of the holiday. |
| [To](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_To) | DateTime? | Gets or sets the last day of the holiday (inclusive). |
| [Label](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttHoliday.html#Syncfusion_Maui_Gantt_GanttHoliday_Label) | string | Gets or sets the label displayed for the holiday. |


### GanttDayWorkingTime

Represents a working time range of a day. Add it to the `DayWorkingTimeCollection`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html)

| Name | Type | Description |
| --- | --- | --- |
| [From](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html#Syncfusion_Maui_Gantt_GanttDayWorkingTime_From) | double | Gets or sets the start of the range in hours (0-24). |
| [To](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDayWorkingTime.html#Syncfusion_Maui_Gantt_GanttDayWorkingTime_To) | double | Gets or sets the end of the range in hours (0-24). |


### GanttRowTaskModel

A read-only snapshot of the state and chart geometry of one task row, returned by `GetRowTaskModel`. The snapshot is not updated after it is taken.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html)

| Name | Type | Description |
| --- | --- | --- |
| [IsExpanded](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_IsExpanded) | bool | Gets a value indicating whether the task is expanded. |
| [Level](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Level) | int | Gets the hierarchy level of the task. Root tasks are level 0. |
| [RowIndex](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_RowIndex) | int | Gets the zero-based row index of the task, or -1 when the task is not visible. |
| [Left](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Left) | double | Gets the left coordinate of the taskbar in the chart. |
| [Width](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Width) | double | Gets the width of the taskbar. |
| [ProgressWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_ProgressWidth) | double | Gets the width of the progress fill within the taskbar. |
| [Dependencies](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttRowTaskModel.html#Syncfusion_Maui_Gantt_GanttRowTaskModel_Dependencies) | IReadOnlyList&lt;GanttDependencyModel&gt; | Gets the dependencies in which the task is the predecessor or the successor. |


### GanttDependencyModel

Describes one predecessor-to-successor dependency of a task, as returned in `GanttRowTaskModel.Dependencies`.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html)

| Name | Type | Description |
| --- | --- | --- |
| [PredecessorTaskId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_PredecessorTaskId) | int | Gets the identifier of the predecessor task. |
| [SuccessorTaskId](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_SuccessorTaskId) | int | Gets the identifier of the successor task. |
| [Type](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_Type) | [GanttDependencyType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html) | Gets the dependency relationship type. |
| [Offset](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyModel.html#Syncfusion_Maui_Gantt_GanttDependencyModel_Offset) | double | Gets the lag in working days (positive or negative). |


### GanttColumn

Represents a grid column. Add it to the `Columns` collection. `GanttColumn` inherits from `TreeGridColumn` and adds no members of its own. See [Columns](https://help.syncfusion.com/gantt-sdk/maui/gantt/columns) for the column properties that you can use.

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttColumn.html)

## Enumerations

### GanttScheduleMode

Defines how task dates are scheduled (`TaskMode`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html)

| Value | Description |
| --- | --- |
| [Auto](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Auto) | The scheduler owns task dates. |
| [Manual](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Manual) | Task dates from the data source are used as supplied and the calendar is skipped. |
| [Custom](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttScheduleMode.html#Syncfusion_Maui_Gantt_GanttScheduleMode_Custom) | The mode is chosen per task through Manual. |


### GanttDependencyType

Defines the dependency types (`DependencyTypes`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html)

| Value | Description |
| --- | --- |
| [FS](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_FS) | Finish-to-Start: the successor starts after the predecessor finishes. |
| [SS](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_SS) | Start-to-Start: the successor starts after the predecessor starts. |
| [FF](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_FF) | Finish-to-Finish: the successor finishes after the predecessor finishes. |
| [SF](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttDependencyType.html#Syncfusion_Maui_Gantt_GanttDependencyType_SF) | Start-to-Finish: the successor finishes after the predecessor starts. |


### TimelineViewMode

Defines the unit of a timeline tier (`GanttTimelineTierSettings.Mode`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html)

| Value | Description |
| --- | --- |
| [None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_None) | No tier. |
| [Minutes](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Minutes) | Each cell represents a number of minutes. |
| [Hour](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Hour) | Each cell represents a number of hours. |
| [Day](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Day) | Each cell represents a number of days. |
| [Week](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Week) | Each cell represents a number of weeks. |
| [Month](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Month) | Each cell represents a number of months. |
| [Year](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.TimelineViewMode.html#Syncfusion_Maui_Gantt_TimelineViewMode_Year) | Each cell represents a number of years. |


### GridLine

Defines the grid lines that are shown (`GridLines`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html)

| Value | Description |
| --- | --- |
| [Horizontal](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Horizontal) | Shows only horizontal row separators. |
| [Vertical](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Vertical) | Shows only vertical separators. |
| [Both](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_Both) | Shows both horizontal and vertical separators. |
| [None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GridLine.html#Syncfusion_Maui_Gantt_GridLine_None) | Shows no grid lines. |


### RowPosition

Defines where a new task is inserted (`AddRecordAsync`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html)

| Value | Description |
| --- | --- |
| [Top](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Top) | Inserts the record at the top of all rows. |
| [Bottom](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Bottom) | Inserts the record at the bottom of all rows. |
| [Above](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Above) | Inserts the record as a sibling directly above the reference task. |
| [Below](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Below) | Inserts the record as a sibling directly below the reference task. |
| [Child](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.RowPosition.html#Syncfusion_Maui_Gantt_RowPosition_Child) | Inserts the record as the last child of the reference task. |


### GanttSplitterView

Defines which panes are shown (`GanttSplitterSettings.View`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html)

| Value | Description |
| --- | --- |
| [Default](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Default) | Uses the configured ColumnIndex or Position. |
| [Grid](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Grid) | Gives the maximum space to the TreeGrid pane by collapsing the timeline pane. |
| [Chart](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttSplitterView.html#Syncfusion_Maui_Gantt_GanttSplitterView_Chart) | Gives the maximum space to the timeline pane by collapsing the TreeGrid pane. |


### GanttToolbarItems

Defines the built-in toolbar items (`EnableItems`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html)

| Value | Description |
| --- | --- |
| [None](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_None) | Specifies that no toolbar items are displayed. |
| [Add](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Add) | Displays the Add toolbar item used to create a new task. |
| [Edit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Edit) | Displays the Edit toolbar item used to edit the selected task. |
| [Delete](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Delete) | Displays the Delete toolbar item used to remove the selected task. |
| [ExpandAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_ExpandAll) | Displays the Expand All toolbar item used to expand all tasks. |
| [CollapseAll](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_CollapseAll) | Displays the Collapse All toolbar item used to collapse all tasks. |
| [Indent](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Indent) | Displays the Indent toolbar item used to indent the selected task one level under its previous sibling. |
| [Outdent](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Outdent) | Displays the Outdent toolbar item used to promote the selected task one level up in the task hierarchy. |
| [Update](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Update) | Displays the Update toolbar item that commits the current edit. |
| [Cancel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_Cancel) | Displays the Cancel toolbar item that abandons the current edit. |
| [All](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.GanttToolbarItems.html#Syncfusion_Maui_Gantt_GanttToolbarItems_All) | Displays all available toolbar items. |


### CloseAction

Defines how the task dialog was closed (`GanttDialogCloseEventArgs.CloseBy`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html)

| Value | Description |
| --- | --- |
| [Icon](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Icon) | Closed with the close icon. |
| [Cancel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Cancel) | Closed with the Cancel button. |
| [Escape](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Escape) | Closed with the Escape key. |
| [Save](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Save) | Closed with the Save button. |
| [Enter](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.CloseAction.html#Syncfusion_Maui_Gantt_CloseAction_Enter) | Closed with the Enter key. |


### DialogType

Defines the type of the task dialog (`GanttDialogCloseEventArgs.DialogType`).

> [API Reference](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html)

| Value | Description |
| --- | --- |
| [Add](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html#Syncfusion_Maui_Gantt_DialogType_Add) | Dialog used to add a task. |
| [Edit](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Gantt.DialogType.html#Syncfusion_Maui_Gantt_DialogType_Edit) | Dialog used to edit a task. |

