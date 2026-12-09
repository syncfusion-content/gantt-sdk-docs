---
layout: post
title: Migration from Xamarin to .NET MAUI Kanban Board | Syncfusion
description: Learn how to migrate from Xamarin.Forms SfKanban to the Syncfusion® .NET MAUI Kanban Board, including API changes and migration guidance.
platform: gantt-sdk
control: SfKanban
documentation: ug
keywords: migrate from xamarin.Forms SfKanban to .net maui SfKanban, transitioning from xamarin.Forms SfKanban to .net maui SfKanban, move from xamarin.Forms SfKanban to .net maui SfKanban, upgrading xamarin.Forms to .net maui SfKanban.
appliesto: UI Component Suite, Gantt SDK
---

# Migration from Xamarin to .NET MAUI Kanban Board

The Kanban Board was rebuilt from scratch using updated APIs and the .NET MAUI graphics library and framework layouts. To maintain consistent API naming in MAUI [SfKanban](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Kanban.SfKanban.html), several API names were changed. The Xamarin-to-MAUI API changes are listed below:

## API migration

To initialize the control, import the Kanban namespace and Initialize [SfKanban](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Kanban.SfKanban.html) as shown in the following code sample. 

<table>
<tr>
<th>Xamarin</th>
</tr>
<tr>
<td>
{% tabs %} 
{% highlight xaml %}
<ContentPage
    . . .
    xmlns:kanban="clr-namespace:Syncfusion.SfKanban.XForms;assembly=Syncfusion.SfKanban.XForms">

    <kanban:SfKanban/>
</ContentPage>
{% endhighlight %}

{% highlight C# %}
using Syncfusion.SfKanban.XForms;
...

SfKanban kanban = new SfKanban();
this.Content = kanban;

{% endhighlight %}
{% endtabs %}
</td>
</tr>
<tr>
<th>.NET MAUI</th>
</tr>
<tr>
<td>
{% tabs %} 

{% highlight xaml %}

<ContentPage
    . . .    
    xmlns:kanban="clr-namespace:Syncfusion.Maui.Kanban;assembly=Syncfusion.Maui.Kanban">
   
    <kanban:SfKanban/>
</ContentPage>
 
{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.Kanban;
. . .
SfKanban kanban = new SfKanban();
this.Content = kanban;

{% endhighlight %}

{% endtabs %}
</td>
</tr>
</table>

The following table illustrates the API migration for the kanban.

### KanbanModel

| Xamarin | .NET MAUI |
| --- | --- |
| ColorKey | IndicatorFill |

### KanbanErrorBarSettings

| Xamarin | .NET MAUI |
| --- | --- |
| Color | Fill |
| MaxValidationColor | MaxValidationFill |
| MinValidationColor | MinValidationFill |

## Known issue

* **Smooth Drag Transition:** Drag transitions will be smoother on mobile devices.
* **Memory Optimization:** Control loading will be optimized for mobile devices.

## Upcoming features

* **Keep Card Support:** Retain specific cards in a column regardless of status changes.
* **Placeholder Customization:** Customize the placeholder displayed during drag-and-drop.
* **Multiple Category Support:** Assign cards to multiple categories for better organization.
* **Custom Empty Column Template:** Define a custom template for columns with no cards.

## Upcoming improvements

* **Drag UI Enhancements:** The drag UI and invalidation indicator will be improved.

## Support and feedback

For migration information not covered by the self-help resources above, submit a [support ticket](https://internalsupport.bolddesk.com/agent/tickets/create) or send a request through the [feedback portal](https://www.syncfusion.com/feedback/maui).