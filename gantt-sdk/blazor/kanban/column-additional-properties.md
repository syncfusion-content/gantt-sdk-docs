---
layout: post
title: Additional Column Properties in Blazor Kanban | Syncfusion
description: Learn how to configure scrolling, editing, dimensions, and appearance for columns in Syncfusion Blazor Kanban.
keywords: blazor kanban additional column properties, syncfusion kanban, column settings
canonical: https://help.syncfusion.com/gantt-sdk/blazor/kanban/column-additional-properties
platform: gantt-sdk
control: Additional Column Properties - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Additional Column Properties in Blazor Kanban

Kanban columns can be configured individually to control card operations, scrolling, dimensions, and appearance. Use the following `KanbanColumn` properties to tailor each column to its role in the workflow.

### AllowColumnScroll

Column scrolling lets users navigate cards inside a column when they extend beyond its visible area. Set `AllowColumnScroll` to `true` on `SfKanban` to enable scrolling.

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowColumnScroll="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowColumnScroll="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
</SfKanban>
```

N> The `AllowColumnScroll` property is not supported when swimlane is enabled.

### AllowEditing

The Syncfusion Blazor Kanban allows card editing to be enabled or disabled for each column. Set `AllowEditing` to `true` to allow editing or `false` to prevent it; this setting is independent of drag-and-drop behavior.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowEditing="false"></KanbanColumn>
```

### AllowDeleting

The Syncfusion Blazor Kanban allows card deletion to be enabled or disabled for each column. Set `AllowDeleting` to `true` to allow deletion or `false` to prevent it.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowDeleting="false"></KanbanColumn>
```

### ReadOnly

A read-only column is useful when cards should remain visible but must not be modified through Kanban interactions. When a column is marked as read-only, users cannot edit its cards and cannot drag cards into or out of the column.

To make a column read-only, set the `ReadOnly` property to `true` on the corresponding `KanbanColumn`.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" ReadOnly="true"></KanbanColumn>
```

### Width

The column width feature allows you to control how much horizontal space each column occupies in the Kanban board. This helps accommodate different amounts of content and create a layout that fits your application's requirements.

To set the width of an individual column, use the `Width` property on the corresponding `KanbanColumn`.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" Width="250px"></KanbanColumn>
```

### MinWidth

The minimum column width feature ensures that a column remains usable and readable when the Kanban board is resized. It prevents a column from shrinking below a specified width, helping maintain the visibility of its content and controls.

To set a minimum width for a column, use the `MinWidth` property on the corresponding `KanbanColumn`.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" MinWidth="150px"></KanbanColumn>
```

### MaxWidth

The maximum column width feature helps maintain a balanced board layout by preventing columns from expanding beyond a specified width. This is useful when column content varies in size and you want to ensure columns do not occupy excessive horizontal space.

To limit how wide a column can become, use the `MaxWidth` property on the corresponding `KanbanColumn`.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" MaxWidth="400px"></KanbanColumn>
```

### AutoFit

The auto-fit feature automatically adjusts a column's width based on its content, helping ensure that card information is displayed without unnecessary truncation. When auto-fit is enabled, the column size is determined by its content rather than a fixed width setting.

To automatically size a column according to its content, set the `AutoFit` property to `true` on the corresponding `KanbanColumn`. When `AutoFit` is enabled, it takes precedence over the `Width` property.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AutoFit="true"></KanbanColumn>
```
N> `AutoFit` takes precedence over `Width`.

### CssClass

The custom CSS class feature allows you to apply your own styles to individual Kanban columns. This enables you to customize the appearance of specific columns, such as changing colors, borders, spacing, or other visual elements to match your application's design requirements.

To apply custom styles to a column, use the `CssClass` property on the corresponding `KanbanColumn` and define the required styles for that CSS class.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" CssClass="open-column"></KanbanColumn>

<style>
    .open-column {
        background-color: #f3f6f9;
    }
</style>
```

### ClipMode

The clip mode feature controls how column content is displayed when it exceeds the available space. Depending on the selected mode, the content can be truncated, displayed with an ellipsis, or shown with an ellipsis and a tooltip containing the full text.

To control how overflowing content is displayed, use the `ClipMode` property on the corresponding `KanbanColumn`. The `Clip` option truncates the content, `Ellipsis` displays an ellipsis (`...`), and `EllipsisWithTooltip` displays an ellipsis and shows the full content in a tooltip.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"
              ClipMode="Syncfusion.Blazor.Grids.ClipMode.EllipsisWithTooltip"></KanbanColumn>
```

### CustomAttributes

The custom attributes feature allows you to add additional HTML attributes to a column element. This is useful for scenarios such as adding custom data attributes, accessibility labels, testing identifiers, or other metadata required by your application.
 
To attach custom HTML attributes to a column, use the `CustomAttributes` property on the corresponding `KanbanColumn` and provide the attribute names and values as a dictionary.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"
              CustomAttributes="@ColumnAttributes"></KanbanColumn>

@code {
    public Dictionary<string, object> ColumnAttributes = new Dictionary<string, object>()
    {
        { "data-workflow", "open" },
        { "aria-label", "Open tasks" }
    };
}
```