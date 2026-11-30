---
layout: post
title: Scheduling Tasks in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to schedule and manage tasks in Syncfusion ASP.NET Core Gantt Chart including task duration, dependencies, and automatic schedule calculation.
keywords: asp.net core gantt scheduling, task scheduling, task duration, date scheduling, task dependencies, project scheduling, syncfusion gantt chart
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/scheduling-tasks
platform: gantt-sdk
control: Scheduling Tasks - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK/overview
---

# Task Scheduling with Duration Units in ASP.NET Core Gantt Chart

## Duration units

Duration units define how task duration values are interpreted and calculated in the Gantt Chart. Duration units can be configured globally for the entire project or individually for each task.

The Gantt Chart control supports the following duration units:

- **Day**: Standard for general planning.
- **Hour**: For detailed task management.
- **Minute**: For short-duration tasks.
- **Week**: Represents a duration calculated using the configured `daysPerWeek` value.
- **Month**: Represents a duration calculated using the configured `daysPerMonth` value.

Configure using:

- [durationUnit](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_DurationUnit): Sets global unit (default: `day`).
- [taskFields.durationUnit](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTaskFields.html#Syncfusion_EJ2_Gantt_GanttTaskFields_DurationUnit): Maps per-task units.
- `daysPerWeek`: Specifies the number of working days that constitute one week duration.
- `daysPerMonth`: Specifies the number of working days that constitute one month duration.
- Duration field values: You can specify the duration unit directly in the duration value (for example, "5 minutes", "2 weeks", or "1 month").

The following example maps duration units:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/durationUnits/durationUnits/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DurationUnits.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/durationUnits/durationUnits/durationUnits.cs %}
{% endhighlight %}
{% endtabs %}

![Alt text](./images/durationUnits.png)

N> The default value of the [`DurationUnit`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTaskFields.html#Syncfusion_EJ2_Gantt_GanttTaskFields_DurationUnit) property is `day`.

### Defining duration unit along with duration field

Duration units for the tasks can also be defined along with the duration values, the below code snippet explains the duration unit for a task along with duration value,

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/durationUnits/durationUnitswithDuration/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DurationUnitswithDuration.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/durationUnits/durationUnitswithDuration/durationUnitswithDuration.cs %}
{% endhighlight %}
{% endtabs %}

![Alt text](./images/durationUnitswithDuration.png)

N> The edit type of the duration column in Gantt is string, to support editing the duration field along with duration units.

## Unscheduled Tasks

Unscheduled tasks are planned for a project without any definite schedule dates. The Gantt control supports rendering the unscheduled tasks. You can create or update the tasks with anyone of start date, end date, and duration values or none. You can enable or disable the unscheduled tasks by using the [`AllowUnscheduledTasks`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_AllowUnscheduledTasks) property. The following images represent the various types of unscheduled tasks in Gantt.

### Start Date Only

![Alt text](./images/startDate-only.png)

### End Date Only

![Alt text](./images/endDate-only.png)

### Duration Only

![Alt text](./images/duration-only.png)

### Milestone

A milestone is a task that has no start and end dates, but it has a duration value of zero. It is represented as follows.

![Alt text](./images/milestone.png)

## Define unscheduled tasks in data source

You can define the various types of unscheduled tasks in the data source as follows,

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/unscheduled-tasks/unscheduled-tasks/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="UnscheduledTasks.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/unscheduled-tasks/unscheduled-tasks/unscheduledTasks.cs %}
{% endhighlight %}
{% endtabs %}

![Alt text](./images/unscheduledTasks.png)

N> If the [`AllowUnscheduledTasks`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_AllowUnscheduledTasks) property is set to false, then the Gantt control automatically calculates the scheduled date values with a default value of duration 1 and the project start date is considered as the start date for the task.

## Working Time Range

In the Gantt control, working hours in a day for a project can be defined by using the [`DayWorkingTime`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_DayWorkingTime) property. Based on the working hours, automatic date scheduling and duration validations for a task are performed.

The following code snippet explains how to define the working time range for the project in Gantt.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/working-time-range/working-time/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Working-time.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/working-time-range/working-time/working-time.cs %}
{% endhighlight %}
{% endtabs %}

The following screen shot shows working time range in Gantt control.

![Alt text](./images/working-time-range.png)

N>_ Individual tasks can lie between any time within the defined working time range of the project.
<br/>_ The [`DayWorkingTime`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_DayWorkingTime) property is used to define the working time for the whole project.

## Weekend/Non-working days

Non-working days/weekend are used to represent the non-productive days in a project. You can define the non-working days in a week using the [`WorkWeek`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_WorkWeek) property in Gantt.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/how-to/changeWorkweek/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="ChangeWorkweek.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/how-to/changeWorkweek/changeWorkweek.cs %}
{% endhighlight %}
{% endtabs %}

![Alt text](./images/changeWorkweek.png)

N> By default, Saturdays and Sundays are considered as non-working days/weekend in a project.
<br/> In the Gantt control, you can make weekend as working day by setting the [`IncludeWeekend`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.Gantt.html#Syncfusion_EJ2_Gantt_Gantt_IncludeWeekend) property to `true`.
<br/> To show or hide weekend in timeline, use [timelineSettings.showWeekend](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Gantt.GanttTimelineSettings.html#Syncfusion_EJ2_Gantt_GanttTimelineSettings_ShowWeekend) property in `timelineSettings`. To know more about `showWeekend`, refer [here](https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/time-line/time-line#showhide-weekends).

### Configure days per week and month

The `daysPerWeek` property specifies how many working days constitute one week, directly impacting how week-based durations are calculated. For example, if `daysPerWeek` is 5, then 1 week equals 5 working days.

Similarly, the `daysPerMonth` property specifies how many working days constitute one month, affecting how month-based durations are converted to actual working days for scheduling calculations. For example, if `daysPerMonth` is 20, then 1 month equals 20 working days.

The following example configures `daysPerWeek` and `daysPerMonth` properties:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/duration-unit-cs2/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="DurationUnitCS2.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/duration-unit-cs2/durationUnitCS2.cs %}
{% endhighlight %}
{% endtabs %}

## Inactive Tasks

The inactive task feature allows specific tasks to be excluded from project scheduling calculations while remaining visible in the Gantt chart. This is useful for representing tasks that are temporarily paused, postponed, cancelled, or not yet ready for execution without removing them from the project plan.

When mark a task as inactive:

* The task keeps its row, its own start and end dates, and its stored duration.
* The task is excluded from predecessor scheduling, parent date and work roll-up, and critical path calculation.
* Links attached to the task are kept in the data source. They are not deleted when the task becomes inactive.

### Configuring Inactive Tasks

To enable inactive task support, inject the `InactiveTask` module and map a boolean field from the data source to the `inActiveState` field in `taskFields`.

When `taskFields.inActiveState` is mapped, the Gantt Chart component automatically displays an checkbox column in the Gantt Chart to change the task's active or inactive state. Also, the state can be changed using edit dialog in `advanced tab`.

The value `true` in the mapped data source field marks the task `inactive`.

The following example demonstrates how to configure inactive task support in the Gantt Chart component.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/inactive-Task/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="InactiveTask.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/inactive-Task/inactiveTask.cs %}
{% endhighlight %}
{% endtabs %}

**Updating inactive tasks dynamically**

The inactive state of a task can be updated at runtime using the `updateRecordByID` method. Pass the task ID and the data source field that mapped to `inActiveState`.

To mark a task inactive:

```bash
gantt.updateRecordByID({
    TaskID: 2,
    Inactive: true
});
```

Multiple tasks can be updated in a single call using the `updateInActiveTaskStateByID` method. Each entry in the array takes the task `id` and an `isInActive` value.

```ts
gantt.updateInActiveTaskStateByID([
    { id: 2, isInActive: true },
    { id: 4, isInActive: false }
]);
```

After the update, the Gantt Chart recalculates the affected schedule and redraws the tasks that changed. The state change is recorded as a single action, so can undo it with the undo redo feature and the checkbox returns to its previous value.

**Parent Task Behavior**

Inactive task status is propagated throughout the task hierarchy to ensure scheduling consistency.

The following rules apply to parent tasks:
* Marking a parent task as inactive automatically marks all of its descendant tasks as inactive.
* A parent task is automatically rendered as inactive when all of its child tasks are inactive.
* Re-activating a child task also re-activates its parent task, while other inactive sibling tasks remain unchanged.
* Parent taskbars are rendered using the inactive visual style whenever the parent task is considered inactive.

**Dependency behavior**

Dependency relationships are preserved when tasks become inactive. The links remain in the project data and continue to be validated based on the active or inactive state of the connected tasks.

The scheduling behavior varies depending on the state of the predecessor and successor tasks:

* **Inactive predecessor, active successor.** An inactive predecessor does not influence the schedule of an active successor.
* **Active predecessor, inactive successor.** The active predecessor still drives the inactive successor, because the predecessor is part of the active schedule.
* **Both tasks inactive.** The link is still validated, so an inactive successor follows its inactive predecessor as expect for a chain of paused tasks.
* **Both tasks active.** Nothing changes. The link behaves exactly as it did before the feature was enabled.

While a task is inactive, its own dates are the ones that count. Dragging, resizing, cell editing, and dialog editing an inactive task change only that task's own dates. They do not move any other task.

Inactive tasks are also left out of critical path calculation, so a paused or cancelled task never appears on the critical path and its end date does not push out the critical reference date for the project.
