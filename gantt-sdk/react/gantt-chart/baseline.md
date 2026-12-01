---
layout: post
title: Baseline in React Gantt Chart | Syncfusion
description: Learn how to configure baseline in Syncfusion React Gantt Chart to compare planned versus actual task schedules for project tracking.
keywords: react gantt baseline, planned vs actual, baseline taskbar, project tracking, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/react/gantt-chart/baseline
platform: gantt-sdk
control: Baseline - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Baselines for Schedule Comparison in React Gantt Chart

The baseline feature in the Gantt Chart component enables comparison between original planned schedules and actual task execution timelines. This visualization provides clear insights into schedule deviations, helping assess project performance and identify areas requiring attention. Baseline functionality displays both the original planned timeline and current progress side-by-side for comprehensive project tracking.

Before implementing baseline functionality, ensure the data source includes baseline date fields and configure the [taskFields](https://ej2.syncfusion.com/react/documentation/api/gantt/taskfields) object with appropriate field mappings. The baseline feature requires proper field mapping to display planned versus actual timelines effectively.

**Baseline fields**:

- [baselineStartDate](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#baselinestartdate): Represents the originally planned start date of a task. This value is used to compare against the actual start date to identify schedule deviations.
- [baselineEndDate](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#baselineenddate): Represents the originally planned end date of a task. It is used to compare against the actual end date.
- [baselineDuration](https://ej2.syncfusion.com/react/documentation/api/gantt/taskFields#baselineduration): Represents the total planned duration of the task. This value is critical for baseline visualization. To represent a baseline milestone, this property must be explicitly set to **0**. Setting `baselineStartDate` and `baselineEndDate` to the same value without setting `baselineDuration` to **0** will result in a one-day baseline task, not a milestone.

## Implement baseline

To enable baseline, configure the Gantt Chart component by setting [renderBaseline](https://ej2.syncfusion.com/react/documentation/api/gantt#renderbaseline) to **true**, mapping `baselineStartDate`, `baselineEndDate`, and optionally `baselineDuration` in `taskFields`. To customize appearance set the [baselineColor](https://ej2.syncfusion.com/react/documentation/api/gantt#baselinecolor) property or the .**e-baseline-bar** CSS class for advanced styling.

```typescript
export let projectData = [
    {
        TaskID: 1,
        TaskName: 'Project Planning',
        StartDate: new Date('02/04/2019'),
        EndDate: new Date('02/08/2019'),
        baselineStartDate: new Date('02/02/2019'),
        baselineEndDate: new Date('02/06/2019'),
        baselineDuration: '5' // Regular baseline.
    },
    {
        TaskID: 2,
        TaskName: 'Milestone Review',
        StartDate: new Date('02/10/2019'),
        EndDate: new Date('02/10/2019'),
        baselineStartDate: new Date('02/09/2019'),
        baselineEndDate: new Date('02/09/2019'),
        baselineDuration: '0' // Milestone baseline.
    }
];

  const baselineColor = 'rgba(255, 107, 107, 0.8)'; // Semi-transparent red baseline.
```

```css
.e-gantt .e-gantt-chart .e-baseline-bar {
    height: 4px;
    border-radius: 2px;
    opacity: 0.9;
    background-color: #4CAF50; 
}
```

The following example demonstrates complete baseline configuration with proper field mapping:

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1" %}

## Implement multiple baselines

The Gantt Chart supports multiple baselines, enabling comparison of multiple planned schedules for the same task. Multiple baselines can be used to preserve project plans at different stages and compare them with the current task timeline. This capability helps track schedule revisions, analyze project progress across planning iterations, and evaluate deviations between planned and actual schedules.

In addition to the primary baseline, up to five additional baselines can be maintained for each task. Each baseline stores its own planned start date, planned end date, and planned duration values, allowing multiple schedule versions to be visualized and compared simultaneously.

To configure multiple baselines, map the corresponding baseline fields in the `taskFields` property. The primary baseline uses the `baselineStartDate`, `baselineEndDate`, and `baselineDuration` mappings. Additional baselines use the `baselineStartDate1` through `baselineStartDate5`, `baselineEndDate1` through `baselineEndDate5`, and `baselineDuration1` through `baselineDuration5` mappings. These field mappings enable multiple schedule versions to be stored and maintained independently for each task.

The following example demonstrates how to configure the primary baseline along with two additional baselines.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/baseline-cs3" %}

### Manage baselines using set baseline

The `setBaseline` method captures the current task schedule and stores it in the specified baseline. For each task, the current start date, end date, and duration values are synchronized with the corresponding baseline fields, preserving the current schedule for future comparison. This method is useful for preserving project plans before schedule revisions, scope changes, project planning updates, or other schedule adjustments.

The `baselineIndex` parameter accepts values from `0` to `5`. Index `0` represents the primary baseline, while indexes `1` through `5` represent the additional baselines. When a baseline is updated, the corresponding baseline start date, end date, and duration fields are automatically synchronized with the current task schedule. This enables multiple schedule plans to be preserved and compared throughout the project lifecycle.

The following example demonstrates how to capture the current schedule in the selected baseline.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/baseline-cs4" %}

### Show or clear baselines

The `showBaseline` method controls the visibility of a specified baseline in the Gantt Chart. The baseline identifier accepts values from `baseline0` to `baseline5`, where baseline0 represents the primary baseline and baseline1 through baseline5 represent additional baselines.

The `clearBaseline` method removes the baseline data associated with a specified baseline while preserving the remaining baselines.

Together, these methods help manage baseline visibility and baseline data independently for schedule comparison and analysis.

The following example demonstrates how to manage baseline visibility and remove baseline data using the `showBaseline` and `clearBaseline` methods.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5/app/datasource.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/baseline-cs5" %}

> For a comprehensive demonstration of baseline functionality, explore the [interactive sample](https://ej2.syncfusion.com/react/demos/#/tailwind3/gantt/baseline).

## Customize baseline using event

You can customize the baseline bar in the Gantt chart using the [queryTaskbarInfo](https://ej2.syncfusion.com/react/documentation/gantt/events#querytaskbarinfo) event.
 
```ts
import { IQueryTaskbarInfoEventArgs } from '@syncfusion/ej2-react-gantt';

const queryTaskbarInfo = (args: IQueryTaskbarInfoEventArgs): void => {
    const element = args.rowElement.querySelector('.e-baseline-bar');
    if (element) {
        (element as HTMLElement).style.background =
            'linear-gradient(red, yellow)';
    }
};
```

## Customize baseline templates

The [baselineTemplate](https://ej2.syncfusion.com/react/documentation/api/gantt#baselinetemplate) property allows customization of baseline rendering by replacing the default baseline UI with a custom HTML structure. This enables advanced scenarios such as rendering additional baseline elements, visual indicators, or multiple baselines using task-specific data.

Set the `baselineTemplate` property with a template string or function. The template receives the task data object, which can be used to dynamically generate baseline elements.

### Multiple baseline rendering using template

By default, the Gantt component supports a single baseline per task. However, using the `baselineTemplate`, you can extend this behavior to render multiple baselines by maintaining additional baseline data within a custom field in your data source.

This enables rich visualization scenarios such as:
* Comparing original vs revised schedules.
* Visualizing multiple planning phases.
* Highlighting deviations across timeline checkpoints.

The following example demonstrates how to render multiple baselines using `baselineTemplate`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/baseline-cs1" %}