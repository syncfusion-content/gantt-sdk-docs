---
layout: post
title: Task Copy and Paste in React Gantt Chart | Syncfusion
description: Learn how to enable and use the task copy and paste feature in Syncfusion React Gantt Chart to duplicate tasks and task hierarchies.
keywords: react gantt copy paste, gantt task copy, gantt task paste, duplicate tasks, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/react/gantt-chart/copy-paste
platform: gantt-sdk
control: Task Copy and Paste - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Task Copy and Paste in React Gantt Chart

The Task Copy and Paste feature copies selected tasks, including child tasks, and inserts the copies below a selected row. Existing tasks and task structures can be reused without recreating them.

## Enabling task task copy and paste

Task copy and paste functionality can be enabled by setting the **allowTaskCopyPaste** property to **true**. This feature operates with row-based selection and requires **allowSelection** to be enabled, with **selectionSettings.mode** configured as **Row** or **Both**. Copy and paste actions are not supported when the selection mode is set to **Cell**. To copy multiple tasks simultaneously, configure **selectionSettings.type** as **Multiple**; otherwise, only individual tasks can be copied.

To enable copy/paste operations, inject the **Edit** service, and set **editSettings.allowAdding** to **true**, as pasted tasks are added as new records.

**Ctrl + C** (**Command + C** on macOS): copies the selected task or tasks.
**Ctrl + V** (**Command + V** on macOS): pastes the copied task or tasks below the selected row.

The following example demonstrates enabling task task copy and paste in the Gantt control.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/copy-paste-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/copy-paste-cs1/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/react/gantt-chart/copy-paste-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/react/gantt-chart/copy-paste-cs1" %}

Once enabled, tasks can be copied and pasted using keyboard shortcuts.

## Limitations

Copy and paste work only through the keyboard shortcuts. There is no built-in touch gesture or toolbar button for them.
Copy and paste do not work with cell selection mode.
