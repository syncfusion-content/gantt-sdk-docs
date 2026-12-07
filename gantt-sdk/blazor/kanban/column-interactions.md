---
layout: post
title: Columns in Blazor Kanban | Syncfusion
description: Configure column behavior, editing, sizing, styling, and content display in the Syncfusion Blazor Kanban component.
keywords: blazor kanban columns, column editing, column sizing, column styling, column interactions
canonical: https://help.syncfusion.com/gantt-sdk/blazor/kanban/column-interactions
platform: gantt-sdk
control: Columns - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Column Interactions in Blazor Kanban

The [Blazor Kanban Board](https://www.syncfusion.com/gantt-sdk/blazor-kanban-board) supports configuring interactions across the board or for individual columns. The examples below use the `TaskModel`, `Tasks`, and column definitions from the [Columns](https://help.syncfusion.com/gantt-sdk/blazor/kanban/columns) guide. Each `KanbanColumn` snippet is placed inside the `KanbanColumns` component.

## Column resizing

Set `AllowResizing` to `true` on `SfKanban` to enable resizing for the board. Set it to `false` on a `KanbanColumn` to prevent users from resizing that specific column.

```cshtml
<SfKanban TValue="TaskModel" KeyField="Status" DataSource="@Tasks" AllowResizing="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowResizing="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>
```

## Card sorting

Set `AllowSorting` to `true` on `SfKanban` to enable sorting across the board. Set it to `false` on a `KanbanColumn` to disable sorting for that column. Configure the card ordering behavior with `KanbanSortSettings`; see [Sorting](https://help.syncfusion.com/gantt-sdk/blazor/kanban/sort) for the available options.

```cshtml
<SfKanban TValue="TaskModel" KeyField="Status" DataSource="@Tasks" AllowSorting="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowSorting="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>
```

## Column drag and drop

Set `AllowColumnDragAndDrop` to `true` on `SfKanban` to allow users to reorder column headers by dragging them. Set it to `false` on a `KanbanColumn` to prevent that column from being dragged.

```cshtml
<SfKanban TValue="TaskModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowColumnDragAndDrop="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>
```

### Column drag-and-drop events

Use the column drag-and-drop events to respond at different stages of a column reorder:

| Event | Event arguments | Description |
| --- | --- | --- |
| `ColumnDragStart` | `ColumnDragStartEventArgs` | Triggers when the user starts dragging a column. |
| `ColumnDropping` | `ColumnDroppingEventArgs` | Triggers while the dragged column is being dropped. |
| `ColumnDropped` | `ColumnDroppedEventArgs` | Triggers after the column drop operation completes. |

Handle these events through `KanbanEvents`. The following example wires each event to its handler:

```cshtml
<SfKanban TValue="TaskModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanEvents TValue="TaskModel"
                  ColumnDragStart="@OnColumnDragStart"
                  ColumnDropping="@OnColumnDropping"
                  ColumnDropped="@OnColumnDropped">
    </KanbanEvents>
</SfKanban>

@code {
    private void OnColumnDragStart(ColumnDragStartEventArgs args)
    {
        // Handle the start of a column drag.
    }

    private void OnColumnDropping(ColumnDroppingEventArgs args)
    {
        // Handle a column while it is being dropped.
    }

    private void OnColumnDropped(ColumnDroppedEventArgs args)
    {
        // Handle the completed column drop.
    }
}
```

### Reorder a column programmatically

Call `ReorderColumnAsync` to move one column from its current index to another index. The following example moves the first column to the second position:

```cshtml
<SfKanban @ref="KanbanRef" TValue="TaskModel" KeyField="Status" DataSource="@Tasks">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>

<button @onclick="MoveColumn">Move column</button>

@code {
    private SfKanban<TaskModel>? KanbanRef;

    private async Task MoveColumn()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ReorderColumnAsync(0, 1);
        }
    }
}
```

### Reorder multiple columns programmatically

Call `ReorderColumnsAsync` with the indices of the columns to move and the target index to reorder multiple columns in one operation:

```cshtml
<SfKanban @ref="KanbanRef" TValue="TaskModel" KeyField="Status" DataSource="@Tasks">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>

<button @onclick="MoveColumns">Move columns</button>

@code {
    private SfKanban<TaskModel>? KanbanRef;

    private async Task MoveColumns()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ReorderColumnsAsync(new List<int> { 0, 1 }, 2);
        }
    }
}
```

## Column scrolling

Set `AllowColumnScroll` to `true` on `SfKanban` to enable scrolling within columns. Set it to `false` on a `KanbanColumn` to disable scrolling for that column.

```cshtml
<SfKanban TValue="TaskModel" KeyField="Status" DataSource="@Tasks" AllowColumnScroll="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowColumnScroll="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
</SfKanban>
```

## AllowEditing

Set `AllowEditing` to `true` on a `KanbanColumn` to allow cards in that column to be edited. Set it to `false` to prevent editing cards in that column. but drag and drop are possible in this case

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowEditing="true"></KanbanColumn>
```

## AllowDeleting

Set `AllowDeleting` to `true` on a `KanbanColumn` to allow cards in that column to be deleted. Set it to `false` to prevent deleting cards in that column.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowDeleting="true"></KanbanColumn>
```

## ReadOnly

Set `ReadOnly` to `true` on a `KanbanColumn` to make the column read-only and prevent editing its cards. Set it to `false` to allow changes. but drag and drop are  not possible in this case

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" ReadOnly="true"></KanbanColumn>
```

## Width

Set `Width` on a `KanbanColumn` to specify its width. The following example sets the column width to 250 pixels.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" Width="250px"></KanbanColumn>
```

## MinWidth

Set `MinWidth` on a `KanbanColumn` to define the minimum width of the column.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" MinWidth="150px"></KanbanColumn>
```

## MaxWidth

Set `MaxWidth` on a `KanbanColumn` to define the maximum width of the column.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" MaxWidth="400px"></KanbanColumn>
```

## AutoFit

Set `AutoFit` to `true` on a `KanbanColumn` to automatically fit the column width to its content. AutoFit take precedence over the width properly

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AutoFit="true"></KanbanColumn>
```

## CssClass

Set `CssClass` on a `KanbanColumn` to apply a custom CSS class to the column. Use the class to style that column.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" CssClass="open-column"></KanbanColumn>

<style>
    .open-column {
        background-color: #f3f6f9;
    }
</style>
```

## ClipMode

Set `ClipMode` to control how overflowing column content is displayed. The `Ellipsis` mode truncates overflowing content with an ellipsis and displays the full content in a tooltip.

```cshtml
<KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"
              ClipMode="ClipMode.Ellipsis"></KanbanColumn>
```

## CustomAttributes

Use `CustomAttributes` to add HTML attributes to a column element. Provide the attributes as a dictionary of names and values.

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
