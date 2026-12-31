---
layout: post
title: Columns in ASP.NET MVC Kanban | Syncfusion
description: Learn how to configure columns, headers, and workflow stages in Syncfusion ASP.NET MVC Kanban for organized task management.
keywords: asp-net-mvc kanban columns, syncfusion kanban, workflow columns, kanban stages
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-mvc/kanban/columns
platform: gantt-sdk
control: Columns - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Columns Configuration and Workflow Stages in ASP.NET MVC Kanban

The **Kanban** columns represent the each stage of the process. The column definitions are used as the **DataSource** schema in the Kanban. The Kanban operations such as drag-and-drop, swimlane, and toggle columns are performed based on column definitions.

## Single-key mapping

Kanban columns are categorized by mapping the **Key** from the datasource using the [`KeyField`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property. The corresponding **Value** in the datasource is mapped inside the columns [`KeyField`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField).  Based on this categorization, Kanban columns are split on this board.

N> The [`KeyField`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property is mandatory to render the columns in the Kanban board.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/single-key/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/single-key/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/single-key/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/singel-key.PNG)

## Multi-key mapping

Kanban board allows to render a single column by mapping multiple keys using [`KeyField`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property. In below sample, specified the multiple keys(Open, Validate) to a single column.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/multi-key/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/multi-key/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/multi-key/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/multi-key.PNG)

## Header text

You can provide the column header text of Kanban columns using the [`HeaderText`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_HeaderText) property. If you have not specified any header text, it will render the header without any text.

## Header template

You can customize the column header with any HTML or CSS element using the `Template` property as shown in the following code.

You can get the following columns data when using header template.

* keyField
* headerText
* minCount
* maxCount
* allowToggle
* isExpanded
* showItemCount
* count

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/header-template/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/header-template/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/header-template/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/header-template.PNG)

## Toggle columns

Kanban allows to expand or collapse its columns using [`AllowToggle`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowToggle) inside the [`Columns`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_Columns) property. When enable the property, it will render the expand or collapse icon to the column header.

N> By default, collapsed column width is set to `50px`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/toggle-columns/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/toggle-columns/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/toggle-columns/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/toggle-columns.PNG)

### Initially collapsed column

By default, all columns are on expanded state when loading the Kanban board initially. But, you can render the columns with collapsed state using the `IsExpanded` property.

N>The `IsExpanded` property only works when enabling the [`AllowToggle`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowToggle) property on particular column.

In the following example, the To Do column is collapsed on initialization of Kanban board.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/initially-collapsed/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/initially-collapsed/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/initially-collapsed/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/initially-collapsed.PNG)

## Drag and Drop
 
The Kanban component allows dynamic column reordering through drag-and-drop interactions. To enable this, set the [`allowColumnDragAndDrop`] property to true. Once enabled, users can rearrange columns by dragging a column header to a new position, with visual feedback highlighting potential drop locations.
 
{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/drag-drop/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/drag-drop/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/drag-drop/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Stacked headers

Stacked headers are the additional headers to column header that will group the similar columns.

Define the grouping of columns **Key** value to the `KeyFields` property and provide the custom header text name to grouped columns using the `Text` property, which is placed inside the `StackedHeaders` property.

In the following code, the kanban columns 'InProgress, Review' are grouped under 'Development phase' category.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/stacked-headers/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/stacked-headers/datasource.cs %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/gantt-sdk/asp-net-mvc/kanban/columns/stacked-headers/controller.cs %}
{% endhighlight %}
{% endtabs %}
Output be like the below.

![kanban](./images/stacked-header.PNG)

## Additional Column Properties

Configure each column to control card operations, dimensions, and appearance. The example below uses `ViewBag.data` as the data source and applies the properties described in this section to the Open column.

```cshtml
@using System.Collections.Generic

@(Html.EJS().Kanban("Kanban").KeyField("Status").DataSource((IEnumerable<object>)ViewBag.data)
    .Columns(col => {
        col.HeaderText("Open").KeyField("Open").AllowEditing(false).AllowDeleting(false)
            .ReadOnly(true).Width("250px").MinWidth("150px").MaxWidth("400px")
            .AutoFit(false).CssClass("open-column").ClipMode("Ellipsis")
            .CustomAttributes(new Dictionary<string, object> {
                { "data-workflow", "open" }, { "data-testid", "open-column" }
            }).Add();
    })
    .CardSettings(card => { card.HeaderField("Id").ContentField("Summary"); })
    .Render())

<style>
    .open-column { background-color: #f3f6f9; }
</style>
```

### AllowEditing

Set [`AllowEditing`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowEditing) to `false` to prevent editing cards in the column. It defaults to `true` and does not control dragging.

### AllowDeleting

Set [`AllowDeleting`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowDeleting) to `false` to prevent deleting cards in the column. It defaults to `true`.

### ReadOnly

Set [`ReadOnly`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_ReadOnly) to `true` to prevent editing and deleting cards and dragging cards into or out of the column. It defaults to `false`. In the example, it also prevents editing and deleting regardless of the individual settings.

### Width

Set [`Width`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_Width) to a CSS width such as `250px` to control the column width. Column width settings do not apply in adaptive mode.

### MinWidth

Set [`MinWidth`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_MinWidth) to a CSS width such as `150px` to set the minimum column width. It also bounds the width calculated by `AutoFit`.

### MaxWidth

Set [`MaxWidth`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_MaxWidth) to a CSS width such as `400px` to set the maximum column width. It also bounds the width calculated by `AutoFit`.

### AutoFit

Set [`AutoFit`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AutoFit) to `true` to estimate the column width from the character counts of its header text and configured card header and content fields. It takes precedence over `Width` and defaults to `false`. Without explicit bounds, it uses a minimum of `150px` and a maximum of `500px`. Board-level auto-fit also enables auto-fit for the column.

### CssClass

Set [`CssClass`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_CssClass) to one or more CSS class names to style the column. The classes are added to both header and content cells.

### ClipMode

Use [`ClipMode`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_ClipMode) to control card content overflow. `Clip`, the default, clips content; `Ellipsis` displays an ellipsis for overflowing content. Ellipsis is not applied when column or board auto-fit is enabled. The example disables column auto-fit so the ellipsis can appear. Keep board-level auto-fit disabled as well.

### CustomAttributes

Use [`CustomAttributes`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_CustomAttributes) to add HTML attributes to column content cells. The example adds data attributes for workflow metadata and testing. The component reserves `data-key`, `data-role`, `role`, `aria-label`, `aria-expanded`, and `data-sf-style`; it ignores these names in custom attributes.
