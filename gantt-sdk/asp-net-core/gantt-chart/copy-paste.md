---
layout: post
title: Copy and Paste in ASP.NET Core Gantt Chart | Syncfusion
description: Learn how to enable and use the copy and paste feature in Syncfusion ASP.NET Core Gantt Chart to duplicate tasks and task hierarchies.
keywords: asp.net core gantt copy paste, gantt task copy, gantt task paste, duplicate tasks, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/gantt-chart/copy-paste
platform: gantt-sdk
control: Copy and Paste - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Copy and Paste in ASP.NET Core Gantt Chart

The Copy and Paste feature lets users copy selected tasks, including their child tasks, and insert the copies below a selected row. Users can reuse existing tasks and task structures without recreating them.

## Enabling copy and paste

Set **allowTaskCopyPaste** to **true** to enable task copy and paste. The feature requires **allowSelection** and row-based selection (**selectionSettings.mode** set to **Row** or **Both**); cell selection is not supported. Set **selectionSettings.type** to **Multiple** to copy multiple tasks at once.

Set **editSettings.allowAdding** to **true**, because pasted tasks are added as new records.

**Ctrl + C** (**Command + C** on macOS): copies the selected task or tasks.
**Ctrl + V** (**Command + V** on macOS): pastes the copied task or tasks below the selected row.

{% tabs %}
{% highlight cshtml tabtitle="Tag Helper" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/how-to/copy-paste-cs1/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="copy-paste.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/gantt-chart/how-to/copy-paste-cs1/copy-paste.cs %}
{% endhighlight %}
{% endtabs %}

## Limitations

Copy and paste work only through keyboard shortcuts. There is no built-in touch gesture or toolbar button.
Copy and paste do not work with cell selection mode.
