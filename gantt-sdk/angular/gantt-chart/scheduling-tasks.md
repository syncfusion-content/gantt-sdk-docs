---
layout: post
title: Scheduling Tasks in Angular Gantt Chart | Modes & Types | Syncfusion
description: Learn how to configure task scheduling in Syncfusion Angular Gantt Chart with auto/manual modes, task types, duration units, working time, and holiday settings.
keywords: angular gantt scheduling, task mode, task type, duration unit, working time, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/angular/gantt-chart/scheduling-tasks
platform: gantt-sdk
control: Scheduling Tasks - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Task Scheduling with Duration Units in Angular Gantt Chart

Task scheduling in the [Angular Gantt Chart](https://www.syncfusion.com/angular-components/angular-gantt-chart) component defines and visualizes task start dates, durations, and end dates as taskbars in a project timeline, enabling precise planning and tracking. Configure scheduling with properties like [taskFields](https://ej2.syncfusion.com/angular/documentation/api/gantt#taskfields) for mapping task data, [taskMode](https://ej2.syncfusion.com/angular/documentation/api/gantt#taskmode) for auto or manual validation, [taskType](https://ej2.syncfusion.com/angular/documentation/api/gantt#tasktype) for fixed unit, work, or duration, and [durationUnit](https://ej2.syncfusion.com/angular/documentation/api/gantt#durationunit) for day, hour, or minute units. Working time, set via [dayWorkingTime](https://ej2.syncfusion.com/angular/documentation/api/gantt#dayworkingtime), and non-working periods, like weekends or holidays, ensure realistic calculations. Events like [dataBound](https://ej2.syncfusion.com/angular/documentation/gantt/events#databound) customize scheduling logic on run-time. Taskbars include ARIA labels for accessibility, describing start, end, and duration, and adapt to responsive designs, though narrow screens may require scrolling for long timelines.

## Configure scheduling modes

Scheduling modes control task date validation:

- **Auto** (default): Validates dates based on dependencies, working time, holidays, and weekends. Parent tasks adjust to child tasks' minimum start and maximum end dates.
- **Manual**: Allows custom dates without automatic validation, editable for parent tasks.
- **Custom**: Renders both auto and manual tasks from the data source.

Configure using:

- [taskMode](https://ej2.syncfusion.com/angular/documentation/api/gantt#taskmode): Sets global mode.
- [taskFields.manual](https://ej2.syncfusion.com/angular/documentation/api/gantt/taskFields#manual): Sets per-task mode.

### Automatically scheduled tasks

The following example configures auto scheduling:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/automatic-tasks-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/automatic-tasks-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/task-scheduling/automatic-tasks-cs1" %}

### Manually scheduled tasks

The following example configures manual scheduling:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/manual-tasks-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/manual-tasks-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/task-scheduling/manual-tasks-cs1" %}

### Custom scheduled

The following example mixes auto and manual tasks:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/custom-tasks-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/custom-tasks-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/task-scheduling/custom-tasks-cs1" %}

## Configure task types

Task types define how changes to duration, work, or resource units affect other properties:

- **FixedUnit** (default): Adjusts duration when work changes, maintaining unit allocation.
- **FixedWork**: Adjusts duration when units change, maintaining work amount.
- **FixedDuration**: Adjusts units when work changes, maintaining duration.

Configure using:

- [taskType](https://ej2.syncfusion.com/angular/documentation/api/gantt#tasktype): Sets global type.
- [taskFields.type](https://ej2.syncfusion.com/angular/documentation/api/gantt/taskFields#type): Sets per-task type.

The following example configures task types:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/work/tasktype-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/work/tasktype-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/work/tasktype-cs1" %}

## Configure duration units

Duration units determine how task length is measured and calculated within the project. The Gantt Chart component supports five duration units that can be applied at both project and individual task levels.

The Gantt Chart component supports the following duration units:

- **Day**: Standard for general planning.
- **Hour**: For detailed task management.
- **Minute**: For short-duration tasks.
- **Week**: A duration calculated using the configured [daysPerWeek](https://ej2.syncfusion.com/angular/documentation/api/gantt#daysperweek) value.
- **Month**: A duration calculated using the configured [daysPerMonth](https://ej2.syncfusion.com/angular/documentation/api/gantt#dayspermonth) value.

Configure using:

- [durationUnit](https://ej2.syncfusion.com/angular/documentation/api/gantt#durationunit): Sets global unit (default: `day`).
- [taskFields.durationUnit](https://ej2.syncfusion.com/angular/documentation/api/gantt/taskFields#durationunit): Maps per-task units.
- [daysPerWeek](https://ej2.syncfusion.com/angular/documentation/api/gantt#daysperweek): Specifies the number of working days that constitute one week duration.
- [daysPerMonth](https://ej2.syncfusion.com/angular/documentation/api/gantt#dayspermonth): Specifies the number of working days that constitute one month duration.
- Duration field values: Includes units directly (e.g., "5 minutes", "2 weeks", or "1 month").

The following example maps duration units:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/mapping-cs2/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/mapping-cs2/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/mapping-cs2/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/mapping-cs2" %}

**Defining duration unit with duration value:**
The following example defines units in duration values:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/durationfield-cs2/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/durationfield-cs2/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/durationfield-cs2" %}

### Configure days per week and month

The [daysPerWeek](https://ej2.syncfusion.com/angular/documentation/api/gantt#daysperweek) property specifies how many working days constitute one week. Similarly, [daysPerMonth](https://ej2.syncfusion.com/angular/documentation/api/gantt#dayspermonth) specifies how many working days constitute one month. These values affect the conversion of week- and month-based durations into working days.

For example, with `daysPerWeek` set to 5, a duration of one week represents five working days. With `daysPerMonth` set to 20, a duration of one month represents twenty working days.

The following example configures `daysPerWeek` and `daysPerMonth` and allows you to update both values:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/duration-units-cs2/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/duration-units-cs2/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="data.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/duration-units-cs2/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/duration-units-cs2" %}

## Enable unscheduled tasks

Unscheduled tasks lack start date, end date, or duration, visualized as milestones or single-day tasks. Enable with [allowUnscheduledTasks](https://ej2.syncfusion.com/angular/documentation/api/gantt#allowunscheduledtasks) set to **true** (default: **false**), defaulting to a 1-day duration from the project start.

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
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/unscheduledtasks-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/unscheduledtasks-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/unscheduledtasks-cs1" %}

I> When child tasks contain only **Duration** values without **StartDate** and **EndDate**, they are rendered as unscheduled tasks. However, parent tasks may still display calculated **StartDate** and **EndDate** values based on the Gantt scheduling engine. If **projectStartDate** is specified, it is used as the scheduling reference date; otherwise, the Gantt Chart component derives the required timeline from the available task data. The **viewStartDate** and **viewEndDate** properties only control the visible timeline range and do not affect parent task date calculations. As a result, parent tasks can display calculated schedule dates even when all child tasks are unscheduled, regardless of whether **projectStartDate**, timeline view dates, or both are defined.

### Convert to milestone using method

You can convert a task into a milestone using the [ConvertToMilestone](https://ej2.syncfusion.com/angular/documentation/api/gantt/index-default#converttomilestone) method.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/unscheduledtasks-method-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/task-scheduling/unscheduledtasks-method-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/task-scheduling/unscheduledtasks-method-cs1" %}

## Configure working time range

Working time ranges define productive hours per day, ensuring accurate scheduling calculations. Configure with [dayWorkingTime](https://ej2.syncfusion.com/angular/documentation/api/gantt#dayworkingtime) sets project-wide working hours.

The following example sets working hours from 9 AM to 6 PM:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/workingtimerange-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/workingtimerange-cs1/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/workingtimerange-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/workingtimerange-cs1" %}

## Configure weekends and non-working days

Non-working days represent periods when project work cannot be performed, such as weekends, holidays, or planned maintenance periods. These settings ensure realistic project scheduling by excluding non-productive time from calculations.

### Configure work week

Define which days of the week are considered working days using the [workWeek](https://ej2.syncfusion.com/angular/documentation/api/gantt#workweek) property.

The following example excludes Monday and Tuesday:

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/changenonworkingday-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/changenonworkingday-cs1/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/changenonworkingday-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/changenonworkingday-cs1" %}

### Weekend configuration

Configure weekends with:

- Default behavior: Saturday and Sunday are non-working.
- Timeline display: [timelineSettings.showWeekend](https://ej2.syncfusion.com/angular/documentation/api/gantt/timelineSettings#showweekend) controls visibility.
- Working weekends: [includeWeekend](https://ej2.syncfusion.com/angular/documentation/api/gantt#includeweekend) set to **true** includes weekends.

## Customize scheduling with events

Customize scheduling with:

- [dataBound](https://ej2.syncfusion.com/angular/documentation/gantt/events#databound): Adjusts task scheduling after data binding, e.g., switching auto-scheduled tasks to manual mode if their start date precedes the project start date.

The following example uses `dataBound` to switch auto-scheduled tasks to manual mode if their start date is before the project start date (04/01/2025):

```typescript
import { Component, ViewEncapsulation, ViewChild } from "@angular/core";
import { GanttComponent, GanttModule } from "@syncfusion/ej2-angular-gantt";

@Component({
  selector: "app-root",
  template: `
    <ejs-gantt
      #gantt
      id="ganttContainer"
      [dataSource]="data"
      height="450px"
      taskMode="Custom"
      [taskFields]="taskSettings"
      (dataBound)="dataBound($event)"
    >
    </ejs-gantt>
  `,
  standalone: true,
  imports: [GanttModule],
})
export class AppComponent {
  @ViewChild("gantt", { static: true })
  public ganttChart: GanttComponent;
  public projectStartDate: Date = new Date("04/01/2025");
  public data: object[] = [
    {
      TaskID: 1,
      TaskName: "Plan project",
      StartDate: new Date("04/03/2025"),
      Duration: 5,
      isManual: false,
    },
    {
      TaskID: 2,
      TaskName: "Develop feature",
      StartDate: new Date("04/03/2025"),
      Duration: 7,
      isManual: false,
    },
    {
      TaskID: 3,
      TaskName: "Test module",
      StartDate: new Date("03/31/2025"),
      Duration: 3,
      isManual: false,
    },
  ];

  public taskSettings: object = {
    id: "TaskID",
    name: "TaskName",
    startDate: "StartDate",
    duration: "Duration",
    manual: "isManual",
  };

  public dataBound(args: object): void {
    const tasks = Array.isArray(this.ganttChart.dataSource)
      ? this.ganttChart.dataSource
      : [];
    tasks.forEach((task: any) => {
      if (
        !task.isManual &&
        task.StartDate &&
        new Date(task.StartDate) < this.projectStartDate
      ) {
        task.isManual = true; // Switch to manual mode.
        this.ganttChart.refresh(); // Refresh Gantt to reflect changes.
      }
    });
  }
}
```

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
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/inactive-task-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/inactive-task-cs1/src/main.ts %}
{% endhighlight %}

{% highlight ts tabtitle="datasource.ts" %}
{% include code-snippet/gantt-sdk/angular/gantt-chart/scheduling-tasks/inactive-task-cs1/src/data.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/gantt-sdk/angular/gantt-chart/scheduling-tasks/inactive-task-cs1" %}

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

## See also

- [How to configure task dependencies?](https://ej2.syncfusion.com/angular/documentation/gantt/taskdependency)
- [How to manage resources?](https://ej2.syncfusion.com/angular/documentation/gantt/resources)
- [How to configure holidays?](https://ej2.syncfusion.com/angular/documentation/gantt/holidays)
