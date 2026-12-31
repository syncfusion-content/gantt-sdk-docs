---
layout: post
title: Columns in JavaScript Kanban | Syncfusion
description: Learn how to configure columns, headers, and workflow stages in Syncfusion JavaScript Kanban for organized task management.
keywords: javascript kanban columns, syncfusion kanban, workflow columns, kanban stages
canonical: https://help.syncfusion.com/gantt-sdk/javascript/kanban/columns
platform: gantt-sdk
control: Columns - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Columns Configuration and Workflow Stages in JavaScript Kanban

The **Kanban** columns represent the each stage of the process. The column definitions are used as the **dataSource** schema in the Kanban. The Kanban operations such as drag-and-drop, swimlane, and toggle columns are performed based on column definitions.

## Single-key mapping

Kanban columns are categorized by mapping the **key** from the datasource using the `keyField` property. The corresponding **value** in the datasource is mapped inside the columns `keyField`. Based on this categorization, Kanban columns are split on this board.

> The `keyField` property is mandatory to render the columns in the Kanban board.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/single-key-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/single-key-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/single-key-cs1" %}

## Multi-key mapping

Kanban board allows to render a single column by mapping multiple keys using `keyField` property. In below sample, specified the multiple keys(Open, Validate) to a single column.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/multiple-keys-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/multiple-keys-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/multiple-keys-cs1" %}

## Header text

You can provide the column header text of Kanban columns using the `headerText` property. If you have not specified any header text, it will render the header without any text.

## Header template

You can customize the column header with any HTML or CSS element using the `template` property as shown in the following code.

You can get the following columns data when using header template.

- keyField
- headerText
- minCount
- maxCount
- allowToggle
- isExpanded
- showItemCount
- count

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/header-template-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/header-template-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/header-template-cs1" %}

## Toggle columns

Kanban allows to expand or collapse its columns using `allowToggle` inside the `columns` property. When enable the property, it will render the expand or collapse icon to the column header.

> By default, collapsed column width is set to `50px`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/toggle-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/toggle-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/toggle-cs1" %}

### Initially collapsed column

By default, all columns are on expanded state when loading the Kanban board initially. But, you can render the columns with collapsed state using the `isExpanded` property.

> The `isExpanded` property only works when enabling the `allowToggle` property on particular column.

In the following example, the backlog column is collapsed on initialization of Kanban board.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/expanded-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/expanded-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/expanded-cs1" %}

## Drag and Drop

The Kanban component allows dynamic column reordering through drag-and-drop interactions. To enable this, set the [`allowColumnDragAndDrop`](https://ej2.syncfusion.com/documentation/api/kanban#allowColumnDragAndDrop) property to true. Once enabled, users can rearrange columns by dragging a column header to a new position, with visual feedback highlighting potential drop locations.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/column-drag-and-drop-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/column-drag-and-drop-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/column-drag-and-drop-cs1" %}

## Stacked headers

Stacked headers are the additional headers to column header that will group the similar columns.

Define the grouping of columns **key** value to the `keyFields` property and provide the custom header text name to grouped columns using the `text` property, which is placed inside the `stackedHeaders` property.

In the following code, the kanban columns 'InProgress, Review' are grouped under 'Development Phase' category.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/kanban/stacked-headers-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/kanban/stacked-headers-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/kanban/stacked-headers-cs1" %}

## Additional Column Properties

Configure individual Kanban columns to control card operations, dimensions, and appearance. Add these properties to an object in the `columns` array.

### AllowEditing

Set [`allowEditing`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#allowediting) to `false` to prevent editing cards in a column. This setting does not affect dragging.

```javascript
{ headerText: 'Open', keyField: 'Open', allowEditing: false }
```

### AllowDeleting

Set [`allowDeleting`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#allowdeleting) to `false` to prevent deleting cards in a column.

```javascript
{ headerText: 'Open', keyField: 'Open', allowDeleting: false }
```

### ReadOnly

Set [`readOnly`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#readonly) to `true` to prevent editing, deleting, dragging, and dropping cards in a column.

```javascript
{ headerText: 'Open', keyField: 'Open', readOnly: true }
```

### Width

Use [`width`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#width) to set the horizontal space occupied by a column. Specify a valid CSS unit. Column width settings do not apply in adaptive mode.

```javascript
{ headerText: 'Open', keyField: 'Open', width: '250px' }
```

### MinWidth

Use [`minWidth`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#minwidth) to set a minimum width for a column. When auto-fit is enabled, the default minimum is `150px`. Column width settings do not apply in adaptive mode.

```javascript
{ headerText: 'Open', keyField: 'Open', minWidth: '150px' }
```

### MaxWidth

Use [`maxWidth`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#maxwidth) to limit a column’s width. When auto-fit is enabled, the default maximum is `500px`. Column width settings do not apply in adaptive mode.

```javascript
{ headerText: 'Open', keyField: 'Open', maxWidth: '400px' }
```

### AutoFit

Set [`autoFit`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#autofit) to `true` to estimate the column width from the character counts of its header text and configured card header and content fields. Auto-fit takes precedence over `width` and uses `minWidth` and `maxWidth` as bounds. Board-level `autoFit` also enables it for every column. Column width settings do not apply in adaptive mode.

```javascript
{ headerText: 'Open', keyField: 'Open', autoFit: true }
```

### CssClass

Use [`cssClass`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#cssclass) to apply custom styles to the header and content cells of a column.

```javascript
{ headerText: 'Open', keyField: 'Open', cssClass: 'open-column' }
```

```css
.e-kanban .e-header-cells.open-column,
.e-kanban .e-content-cells.open-column {
    background-color: #f3f6f9;
}
```

### ClipMode

Use [`clipMode`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#clipmode) to control overflowing card content. `Clip` truncates the content, and `Ellipsis` displays an ellipsis. Ellipsis does not apply when auto-fit is enabled.

```javascript
{ headerText: 'Open', keyField: 'Open', clipMode: 'Ellipsis' }
```

### CustomAttributes

Use [`customAttributes`](https://ej2.syncfusion.com/javascript/documentation/api/kanban/columns#customattributes) to add HTML attributes to the column content cells. The component reserves attributes such as `role`, `aria-label`, and `data-key`.

```javascript
{ headerText: 'Open', keyField: 'Open', customAttributes: { 'data-workflow': 'open' } }
```
