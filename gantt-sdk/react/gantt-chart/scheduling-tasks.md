---
layout: post
title: Scheduling Tasks in React Gantt Chart | Syncfusion
description: Learn how to configure task scheduling modes, types, duration units, and working time in Syncfusion React Gantt Chart for accurate project planning.
keywords: react gantt scheduling, task modes, duration units, working time, auto scheduling, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/react/gantt-chart/scheduling-tasks
platform: gantt-sdk
control: Scheduling Tasks - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Task Scheduling with Duration Units in React Gantt Chart

Task scheduling in the [React Gantt Chart](https://www.syncfusion.com/react-components/react-gantt-chart) component defines and visualizes task start dates, durations, and end dates as taskbars in a project timeline, enabling precise planning and tracking. Configure scheduling with properties like [taskFields](https://ej2.syncfusion.com/react/documentation/api/gantt#taskfields) for mapping task data, [taskMode](https://ej2.syncfusion.com/react/documentation/api/gantt#taskmode) for auto or manual validation, [taskType](https://ej2.syncfusion.com/react/documentation/api/gantt#tasktype) for fixed unit, work, or duration, and [durationUnit](https://ej2.syncfusion.com/react/documentation/api/gantt#durationunit) for day, hour, or minute units. Working time, set via [dayWorkingTime](https://ej2.syncfusion.com/react/documentation/api/gantt#dayworkingtime), and non-working periods, like weekends or holidays, ensure realistic calculations. Events like [dataBound](https://ej2.syncfusion.com/react/documentation/gantt/events#databound) customize scheduling logic on run-time. Taskbars include ARIA labels for accessibility, describing start, end, and duration, and adapt to responsive designs, though narrow screens may require scrolling for long timelines.

## Configure scheduling modes

Scheduling modes control task date validation:

- **Auto** (default): Validates dates based on dependencies, working time, holidays, and weekends. Parent tasks adjust to child tasks' minimum start and maximum end dates.
- **Manual**: Allows custom dates without automatic validation, editable for parent tasks.
- **Custom**: Renders both auto and manual tasks from the data source.

Configure using:

- [taskMode](https://ej2.syncfusion.com/react/documentation/api/gantt#taskmode): Sets global mode.
- [taskFields.manual](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#manual): Sets per-task mode.

### Automatically scheduled Tasks

The following example configures auto scheduling:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs1" %}

### Manually scheduled Tasks

The following example configures manual scheduling:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs2" %}

### Custom scheduled

The following example mixes auto and manual tasks:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs3/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/task-scheduling-cs3" %}

## Configure task types

Task types define how changes to duration, work, or resource units affect other properties:

- **FixedUnit** (default): Adjusts duration when work changes, maintaining unit allocation.
- **FixedWork**: Adjusts duration when units change, maintaining work amount.
- **FixedDuration**: Adjusts units when work changes, maintaining duration.

Configure using:

- [taskType](https://ej2.syncfusion.com/react/documentation/api/gantt#tasktype): Sets global type.
- [taskFields.type](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#type): Sets per-task type.

The following example configures task types:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/tasktype-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/tasktype-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/tasktype-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/tasktype-cs1" %}

## Configure duration units

Duration units define how task duration values are interpreted and calculated in the Gantt Chart. Duration units can be configured globally for the entire project or individually for each task.

The Gantt Chart component supports the following duration units:

- **Day**: Standard for general planning.
- **Hour**: For detailed task management.
- **Minute**: For short-duration tasks.
- **Week**: Represents a duration calculated using the configured [daysPerWeek](https://ej2.syncfusion.com/react/documentation/api/gantt#daysperweek) value.
- **Month**: Represents a duration calculated using the configured [daysPerMonth](https://ej2.syncfusion.com/react/documentation/api/gantt#dayspermonth) value.

Configure using:

- [durationUnit](https://ej2.syncfusion.com/react/documentation/api/gantt#durationunit): Sets global unit (default: `day`).
- [taskFields.durationUnit](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#durationunit): Maps per-task units.
- Duration field values: Includes units directly (e.g., "5 minutes").

The following example maps duration units:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs3/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs3" %}

**Defining duration unit with duration value:**

The following example defines units in duration values:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs5/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs5/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs5" %}

### Configure days per week and month

The `daysPerWeek` property specifies how many working days constitute one week, directly impacting how week-based durations are calculated. For example, if `daysPerWeek` is 5, then 1 week equals 5 working days.

Similarly, the `daysPerMonth` property specifies how many working days constitute one month, affecting how month-based durations are converted to actual working days for scheduling calculations. For example, if `daysPerMonth` is 20, then 1 month equals 20 working days.

The following example configures `daysPerWeek` and `daysPerMonth` properties:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/durationunit-cs2" %}

## Enable unscheduled tasks

Unscheduled tasks lack start date, end date, or duration, visualized as milestones or single-day tasks. Enable with [allowUnscheduledTasks](https://ej2.syncfusion.com/react/documentation/api/gantt#allowunscheduledtasks) set to **true** (default: **false**), defaulting to a 1-day duration from the project start.

Available unscheduled task types:

- **Start date only**

  Tasks with only a start date defined, allowing for open-ended planning.

  ![Start date only task](images/startDate-only.png)

- **End date only**

  Tasks with only an end date defined, useful for deadline-driven activities.

  ![End date only task](images/endDate-only.png)

- **Duration only**

  Tasks with only duration specified, providing flexibility in scheduling timing.

  ![Duration only task](images/duration-only.png)

- **Milestone**

  Special tasks with zero duration representing key project events or deliverables.

  ![Milestone task](images/milestone.png)

The following example enables unscheduled tasks:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtask-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtask-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtask-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/unscheduledtask-cs1" %}

### Convert to milestone using method

You can convert a task into a milestone using the [ConvertToMilestone](https://ej2.syncfusion.com/react/documentation/api/gantt/index-default#converttomilestone) method.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtasks-method-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtasks-method-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/unscheduledtasks-method-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/unscheduledtasks-method-cs1" %}

## Configure working time range

Working time ranges define productive hours per day, ensuring accurate scheduling calculations. Configure with [dayWorkingTime](https://ej2.syncfusion.com/react/documentation/api/gantt#dayworkingtime) sets project-wide working hours.

The following example sets working hours from 9 AM to 6 PM:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/workingTimeRange-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/workingTimeRange-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/workingTimeRange-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/workingTimeRange-cs1" %}

Non-working days represent periods when project work cannot be performed, such as weekends, holidays, or planned maintenance periods. These settings ensure realistic project scheduling by excluding non-productive time from calculations.

### Configure work week

Define which days of the week are considered working days using the [workWeek](https://ej2.syncfusion.com/react/documentation/api/gantt#workweek) property.

The following example excludes Monday and Tuesday:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/how-to-changeworkweek-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/how-to-changeworkweek-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/how-to-changeworkweek-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/how-to-changeworkweek-cs1" %}

### Weekend configuration

Configure weekends with:

- Default behavior: Saturday and Sunday are non-working.
- Timeline display: [timelineSettings.showWeekend](https://ej2.syncfusion.com/react/documentation/api/gantt/timelineSettings#showweekend) controls visibility.
- Working weekends: [includeWeekend](https://ej2.syncfusion.com/react/documentation/api/gantt#includeweekend) set to **true** includes weekends.

## Customize scheduling with events

Customize scheduling with:

- [dataBound](https://ej2.syncfusion.com/react/documentation/gantt/events#databound): Adjusts task scheduling after data binding, e.g., switching auto-scheduled tasks to manual mode if their start date precedes the project start date.

The following example uses `dataBound` to switch auto-scheduled tasks to manual mode if their start date is before the project start date (04/01/2025):

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/scheduling-customization-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/scheduling-customization-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/scheduling-customization-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/scheduling-customization-cs1" %}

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
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/inactive-task-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/inactive-task-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/inactive-task-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/inactive-task-cs1" %}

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

## See also

- [How to configure task dependencies?](https://ej2.syncfusion.com/react/documentation/gantt/task-dependency)
- [How to manage resources?](https://ej2.syncfusion.com/react/documentation/gantt/resources)
- [How to configure holidays?](https://ej2.syncfusion.com/react/documentation/gantt/holidays)
