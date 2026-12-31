---
layout: post
title: Columns in Vue Kanban | Syncfusion
description: Learn how to configure columns, headers, and workflow stages in Syncfusion Vue Kanban for organized task management.
keywords: vue kanban columns, syncfusion kanban, workflow columns, kanban stages
canonical: https://help.syncfusion.com/gantt-sdk/vue/kanban/columns
platform: gantt-sdk
control: Columns - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Columns Configuration and Workflow Stages in Vue Kanban

The **Kanban** columns represent the each stage of the process. The column definitions are used as the **dataSource** schema in the Kanban. The Kanban operations such as drag-and-drop, swimlane, and toggle columns are performed based on column definitions.

## Single-key mapping

Kanban columns are categorized by mapping the **key** from the datasource using the `keyField` property. The corresponding **value** in the datasource is mapped inside the columns `keyField`. Based on this categorization, Kanban columns are split on this board.

> The `keyField` property is mandatory to render the columns in the Kanban board.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/single-key-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/single-key-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/single-key-cs1" %}

## Multi-key mapping

Kanban board allows to render a single column by mapping multiple keys using `keyField` property. In below sample, specified the multiple keys(Open, Validate) to a single column.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/multiple-keys-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/multiple-keys-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/multiple-keys-cs1" %}

## Header text

You can provide the column header text of Kanban columns using the `headerText` property. If you have not specified any header text, it will render the header without any text.

## Header template

To learn about Kanban customize column header using templates, you can check out this video:

{% youtube "https://www.youtube.com/watch?v=gjWe5NO_DfM" %}

You can customize the column header with any HTML or CSS element using the `template` property as shown in the following code.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/header-template-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/header-template-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/header-template-cs1" %}

## Toggle columns

Kanban allows to expand or collapse its columns using `allowToggle` inside the `columns` property. When enable the property, it will render the expand or collapse icon to the column header.

> By default, collapsed column width is set to `50px`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/toggle-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/toggle-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/toggle-cs1" %}

### Initially collapsed column

By default, all columns are on expanded state when loading the Kanban board initially. But, you can render the columns with collapsed state using the `isExpanded` property.

> The `isExpanded` property only works when enabling the `allowToggle` property on particular column.

In the following example, the backlog column is collapsed on initialization of Kanban board.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/expanded-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/expanded-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/expanded-cs1" %}

## Drag and Drop

The Kanban component allows dynamic column reordering through drag-and-drop interactions. To enable this, set the [`allowColumnDragAndDrop`](https://ej2.syncfusion.com/vue/documentation/api/kanban#allowcolumndraganddrop) property to true. Once enabled, users can rearrange columns by dragging a column header to a new position, with visual feedback highlighting potential drop locations.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/column-drag-and-drop-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/column-drag-and-drop-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/column-drag-and-drop-cs1" %}

## Stacked headers

Stacked headers are the additional headers to column header that will group the similar columns.

Define the grouping of columns **key** value to the `keyFields` property and provide the custom header text name to grouped columns using the `text` property, which is placed inside the `stackedHeaders` property.

To learn about Kanban stacked headers, you can check out this video:

{% youtube "https://www.youtube.com/watch?v=mDKxfY5WFzE" %}

In the following code, the kanban columns 'InProgress, Review' are grouped under 'Development Phase' category.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/stacked-headers-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/gantt-sdk/vue/kanban/stacked-headers-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/vue/kanban/stacked-headers-cs1" %}

## Additional Column Properties

Configure each column to control card operations, dimensions, and appearance. Add the following column examples inside the board’s columns collection.

### allowEditing

Set [allowEditing](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#allowediting) to `false` to prevent editing cards in a column. It defaults to `true` and does not control dragging.

```html
<e-column headerText="Open" keyField="Open" :allowEditing="false"></e-column>
```

### allowDeleting

Set [allowDeleting](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#allowdeleting) to `false` to prevent deleting cards in a column. It defaults to `true`.

```html
<e-column headerText="Open" keyField="Open" :allowDeleting="false"></e-column>
```

### readOnly

Set [readOnly](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#readonly) to `true` to prevent editing, deleting, dragging, and dropping cards in a column. It defaults to `false` and overrides the corresponding operation settings.

```html
<e-column headerText="Open" keyField="Open" :readOnly="true"></e-column>
```

### width

Set [width](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#width) to a CSS length to control a column’s width. Column width settings do not apply in adaptive mode.

```html
<e-column headerText="Open" keyField="Open" width="250px"></e-column>
```

### minWidth

Set [minWidth](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#minwidth) to a CSS length to set a lower bound for a column. When `autoFit` is enabled, the default minimum is `150px`. Width settings do not apply in adaptive mode.

```html
<e-column headerText="Open" keyField="Open" minWidth="150px"></e-column>
```

### maxWidth

Set [maxWidth](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#maxwidth) to a CSS length to set an upper bound for a column. When `autoFit` is enabled, the default maximum is `500px`. Width settings do not apply in adaptive mode.

```html
<e-column headerText="Open" keyField="Open" maxWidth="400px"></e-column>
```

### autoFit

Set [autoFit](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#autofit) to `true` to estimate the column width from the character counts of its header text and configured card header and content fields. It defaults to `false`. Auto-fit takes precedence over `width` and uses `minWidth` and `maxWidth` as bounds. Board-level `autoFit` also enables it for every column. Width settings do not apply in adaptive mode.

```html
<e-column headerText="Open" keyField="Open" :autoFit="true"></e-column>
```

### cssClass

Set [cssClass](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#cssclass) to add one or more CSS classes to the column header and content cells.

```html
<e-column headerText="Open" keyField="Open" cssClass="workflow-column"></e-column>
```

Add the following styles to a global stylesheet to distinguish the column header and content cells:

```css
.e-kanban .e-header-cells.workflow-column {
    background-color: #dbeafe;
}

.e-kanban .e-content-cells.workflow-column {
    background-color: #eff6ff;
}
```

### clipMode

Set [clipMode](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#clipmode) to `Ellipsis` to truncate card content with an ellipsis. The supported values are `Clip` (the default) and `Ellipsis`. Ellipsis is not applied when column-level or board-level `autoFit` is enabled.

```html
<e-column headerText="Open" keyField="Open" clipMode="Ellipsis"></e-column>
```

### customAttributes

Use [customAttributes](https://ej2.syncfusion.com/vue/documentation/api/kanban/columnsModel#customattributes) to add HTML attributes to the column content cells. Reserved attributes, including `aria-label`, are ignored. Use a data attribute for custom metadata.

```html
<e-column headerText="Open" keyField="Open" :customAttributes="{ 'data-workflow': 'open' }"></e-column>
```
