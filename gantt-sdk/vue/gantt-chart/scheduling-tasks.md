---
layout: post
title: Scheduling Tasks in Vue Gantt Chart | Syncfusion
description: Learn how to schedule and manage tasks in Syncfusion Vue Gantt Chart with duration units, date ranges, and dependencies.
keywords: vue gantt scheduling, task duration, scheduling modes, task dates, dependencies, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/vue/gantt-chart/scheduling-tasks
platform: gantt-sdk
control: Scheduling Tasks - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Task Scheduling with Duration Units in Vue Gantt Chart

## Duration units

Duration units define how task duration values are interpreted and calculated in the Gantt Chart. Duration units can be configured globally for the entire project or individually for each task.

In the Gantt Chart component, the tasks' duration value can be measured by the following duration units:

* **Day**: Standard for general planning. Represents a single calendar or working day.
* **Hour**: For detailed task management. Useful for tasks measured in hours within a day.
* **Minute**: For short-duration tasks. Ideal for tasks requiring precise time tracking in minutes.
* **Week**: Represents a duration calculated using the configured [daysPerWeek](https://ej2.syncfusion.com/vue/documentation/api/gantt#daysperweek) value. This is useful for tasks that span multiple days but are easier to express in weeks.
* **Month**: Represents a duration calculated using the configured [daysPerMonth](https://ej2.syncfusion.com/vue/documentation/api/gantt#dayspermonth) value. This is helpful for longer-duration tasks that are naturally measured in months.

In the Gantt Chart component, you can define the duration unit for whole project by using the [durationUnit](https://ej2.syncfusion.com/vue/documentation/api/gantt#durationunit) property. When you define a value for this property, the duration unit will be applied for all tasks that do not have duration unit value.

Each task in the project can be defined with different duration units and the duration unit of a task can be defined by the following ways:
* Using the [taskFields.durationUnit](https://ej2.syncfusion.com/vue/documentation/api/gantt/taskFields#durationunit) property, you can map the duration unit of data source field.
* Defining the duration unit value along with duration field in the data source.

### Mapping the duration unit field

The following code snippet explains mapping the data source field of the duration unit to the Gantt Chart component using the [taskFields.durationUnit](https://ej2.syncfusion.com/vue/documentation/api/gantt/taskFields#durationunit) property.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs3" %}

> NOTE
The default value of the [durationUnit](https://ej2.syncfusion.com/vue/documentation/api/gantt#durationunit) property is `day`.

### Defining duration unit along with duration field

A duration unit for a task can be defined along with duration value, the following code snippet explains the duration unit for a task along with duration value.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs4/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs4" %}

>NOTE:
The edit type of the duration column in Gantt is string to edit the duration field along with duration units.

### Configure days per week and month

The `daysPerWeek` property specifies how many working days constitute one week, directly impacting how week-based durations are calculated. For example, if `daysPerWeek` is 5, then 1 week equals 5 working days.

Similarly, the `daysPerMonth` property specifies how many working days constitute one month, affecting how month-based durations are converted to actual working days for scheduling calculations. For example, if `daysPerMonth` is 20, then 1 month equals 20 working days.

The following example configures `daysPerWeek` and `daysPerMonth` properties:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/durationunit-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/durationunit-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/durationunit-cs2" %}

## Unscheduled tasks

Unscheduled tasks are planned for a project without any definite schedule dates. The Gantt Chart component supports rendering the unscheduled tasks. You can create or update the tasks with anyone of start date, end date, and duration values or none. You can enable or disable the unscheduled tasks by using the [allowUnscheduledTasks](https://ej2.syncfusion.com/vue/documentation/api/gantt#allowunscheduledtasks) property.

## Unscheduled task types

The following images represent the various types of unscheduled tasks in Gantt.

### Start date only

![Alt text](images/startDate-only.png)

### End date only

![Alt text](images/endDate-only.png)

### Duration only

![Alt text](images/duration-only.png)

### Milestone

A milestone is a task that has no start and end dates, but it has a duration value of zero. It is represented as follows.

![Alt text](images/milestone.png)

### Define unscheduled tasks in data source

You can define the various types of unscheduled tasks in the data source as follows.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs5/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs5/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs5" %}

> NOTE
> If the [allowUnscheduledTasks](https://ej2.syncfusion.com/vue/documentation/api/gantt#allowunscheduledtasks) property is set to false, then the Gantt control automatically calculates the scheduled date values with a default value of duration 1 and the project start date is considered as the start date for the task.

## Working time range

In the Gantt Chart component, working hours in a day for a project can be defined by using the [dayWorkingTime](https://ej2.syncfusion.com/vue/documentation/api/gantt#dayworkingtime) property. Based on the working hours, automatic date scheduling and duration validations for a task are performed.

The following code snippet explains how to define the working time range for the project in Gantt.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs6/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs6/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs6" %}

> NOTE
>* Individual tasks can lie between any time within the defined working time range of the project.
>* The [dayWorkingTime](https://ej2.syncfusion.com/vue/documentation/api/gantt#dayworkingtime) property is used to define the working time for the whole project.

## Weekend / Non-working days

Non-working days/weekend are used to represent the non-productive days in a project. You can define the non-working days in a week using the [workWeek](https://ej2.syncfusion.com/vue/documentation/api/gantt#workweek) property in Gantt.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs7/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs7/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/scheduling-tasks-cs7" %}

## Inactive Tasks

The inactive task feature allows specific tasks to be excluded from project scheduling calculations while remaining visible in the Gantt chart. This is useful for representing tasks that are temporarily paused, postponed, inactive, or not yet ready for execution without removing them from the project plan.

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
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/inactive-task-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/gantt-chart/inactive-task-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/gantt-chart/inactive-task-cs1" %}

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

Inactive tasks are also excluded from critical path calculations. Therefore, a paused or inactive task never appears on the critical path, and its end date does not affect the project's critical reference date.

> By default, Saturdays and Sundays are considered as non-working days/weekend in a project.
> To show or hide weekend in timeline, use [timelineSettings.showWeekend](https://ej2.syncfusion.com/vue/documentation/api/gantt/timelineSettings#showweekend) property in `timelineSettings`. To know more about `showWeekend`, refer [here](https://ej2.syncfusion.com/vue/documentation/gantt/time-line/time-line#showhide-weekends).
> In the Gantt Chart component, you can make weekend as working day by setting the [includeWeekend](https://ej2.syncfusion.com/vue/documentation/api/gantt#includeweekend) property to `true`.
