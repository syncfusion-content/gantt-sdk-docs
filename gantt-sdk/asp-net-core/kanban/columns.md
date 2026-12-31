---
layout: post
title: Columns in ASP.NET Core Kanban | Syncfusion
description: Learn how to configure columns, headers, and workflow stages in Syncfusion ASP.NET Core Kanban for organized task management.
keywords: asp-net-core kanban columns, syncfusion kanban, workflow columns, kanban stages
canonical: https://help.syncfusion.com/gantt-sdk/asp-net-core/kanban/columns
platform: gantt-sdk
control: Columns - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Columns Configuration and Workflow Stages in ASP.NET Core Kanban

The **Kanban** columns represent the each stage of the process. The column definitions are used as the **dataSource** schema in the Kanban. The Kanban operations such as drag-and-drop, swimlane, and toggle columns are performed based on column definitions.

## Single-key mapping

Kanban columns are categorized by mapping the **key** from the datasource using the [`keyField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property. The corresponding **value** in the datasource is mapped inside the columns [`keyField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField).  Based on this categorization, Kanban columns are split on this board.

N> The [`keyField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property is mandatory to render the columns in the Kanban board.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/single-key/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/single-key/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/singel-key.png)

## Multi-key mapping

Kanban board allows to render a single column by mapping multiple keys using [`keyField`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_KeyField) property. In below sample, specified the multiple keys(Open, Validate) to a single column.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/multi-key/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/multi-key/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/multi-key.png)

## Header text

You can provide the column header text of Kanban columns using the [`headerText`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_HeaderText) property. If you have not specified any header text, it will render the header without any text.

## Header template

You can customize the column header with any HTML or CSS element using the `template` property as shown in the following code.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/header-template/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/header-template/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/header-template.png)

## Toggle columns

Kanban allows to expand or collapse its columns using [`allowToggle`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowToggle) inside the [`columns`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_Columns) property. When enable the property, it will render the expand or collapse icon to the column header.

N> By default, collapsed column width is set to `50px`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/toggle-columns/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/toggle-columns/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/toggle-columns.png)

### Initially collapsed column

By default, all columns are on expanded state when loading the Kanban board initially. But, you can render the columns with collapsed state using the [`isExpanded`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_IsExpanded) property.

N>The [`isExpanded`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_IsExpanded) property only works when enabling the [`allowToggle`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowToggle) property on particular column.

In the following example, the To Do column is collapsed on initialization of Kanban board.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/initially-collapsed/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/initially-collapsed/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/initially-collapsed.png)

## Drag and Drop
 
The Kanban component allows dynamic column reordering through drag-and-drop interactions. To enable this, set the [`allowColumnDragAndDrop`] property to true. Once enabled, users can rearrange columns by dragging a column header to a new position, with visual feedback highlighting potential drop locations.
 
{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/drag-drop/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/drag-drop/datasource.cs %}
{% endhighlight %}
{% endtabs %}

## Stacked headers

Stacked headers are the additional headers to column header that will group the similar columns.

Define the grouping of columns **Key** value to the `keyFields` property and provide the custom header text name to grouped columns using the `text` property, which is placed inside the [`stackedHeaders`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.Kanban.html#Syncfusion_EJ2_Kanban_Kanban_StackedHeaders) property.

In the following code, the kanban columns 'InProgress, Review' are grouped under 'Development phase' category.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/stacked-headers/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Datasource.cs" %}
{% include code-snippet/gantt-sdk/asp-net-core/kanban/columns/stacked-headers/datasource.cs %}
{% endhighlight %}
{% endtabs %}

Output be like the below.

![kanban](./images/stacked-header.png)

## Additional Column Properties

Configure each column to control card operations, dimensions, and appearance. The example below uses `ViewBag.data` as the data source and applies the properties described in this section to the Open column.

```cshtml
@using System.Collections.Generic

<ejs-kanban id="Kanban" keyField="Status" dataSource="@ViewBag.data">
    <e-kanban-columns>
        <e-kanban-column headerText="Open" keyField="Open" allowEditing="false"
                         allowDeleting="false" readOnly="true" width="250px"
                         minWidth="150px" maxWidth="400px" autoFit="false"
                         cssClass="open-column" clipMode="Ellipsis"
                         customAttributes="@(new Dictionary<string, object> { { "data-workflow", "open" }, { "data-testid", "open-column" } })">
        </e-kanban-column>
    </e-kanban-columns>
    <e-kanban-cardsettings headerField="Id" contentField="Summary"></e-kanban-cardsettings>
</ejs-kanban>

<style>
    .open-column { background-color: #f3f6f9; }
</style>
```

### allowEditing

Set [`allowEditing`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowEditing) to `false` to prevent editing cards in the column. It defaults to `true` and does not control dragging.

### allowDeleting

Set [`allowDeleting`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AllowDeleting) to `false` to prevent deleting cards in the column. It defaults to `true`.

### readOnly

Set [`readOnly`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_ReadOnly) to `true` to prevent editing and deleting cards and dragging cards into or out of the column. It defaults to `false`. In the example, it also prevents editing and deleting regardless of the individual settings.

### width

Set [`width`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_Width) to a CSS width such as `250px` to control the column width. Column width settings do not apply in adaptive mode.

### minWidth

Set [`minWidth`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_MinWidth) to a CSS width such as `150px` to set the minimum column width. It also bounds the width calculated by `autoFit`.

### maxWidth

Set [`maxWidth`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_MaxWidth) to a CSS width such as `400px` to set the maximum column width. It also bounds the width calculated by `autoFit`.

### autoFit

Set [`autoFit`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_AutoFit) to `true` to estimate the column width from the character counts of its header text and configured card header and content fields. It takes precedence over `width` and defaults to `false`. Without explicit bounds, it uses a minimum of `150px` and a maximum of `500px`. Board-level auto-fit also enables auto-fit for the column.

### cssClass

Set [`cssClass`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_CssClass) to one or more CSS class names to style the column. The classes are added to both header and content cells.

### clipMode

Use [`clipMode`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_ClipMode) to control card content overflow. `Clip`, the default, clips content; `Ellipsis` displays an ellipsis for overflowing content. Ellipsis is not applied when column or board auto-fit is enabled. The example disables column auto-fit so the ellipsis can appear. Keep board-level auto-fit disabled as well.

### customAttributes

Use [`customAttributes`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Kanban.KanbanColumn.html#Syncfusion_EJ2_Kanban_KanbanColumn_CustomAttributes) to add HTML attributes to column content cells. The example adds data attributes for workflow metadata and testing. The component reserves `data-key`, `data-role`, `role`, `aria-label`, `aria-expanded`, and `data-sf-style`; it ignores these names in custom attributes.
