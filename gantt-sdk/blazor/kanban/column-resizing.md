---
layout: post
title: Column Resizing in Blazor Kanban | Syncfusion
description: Learn how to enable column resizing in Syncfusion Blazor Kanban, control resizing for individual columns, and respond to resizing events.
keywords: blazor kanban column resizing, syncfusion kanban, resize columns
canonical: https://help.syncfusion.com/gantt-sdk/blazor/kanban/column-resizing
platform: gantt-sdk
control: Column Resizing - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Column Resizing in Blazor Kanban

The Syncfusion Blazor Kanban supports column resizing, allowing users to adjust the width of a column by dragging the edge of its header.

To enable column resizing, set the `AllowResizing` property to `true` on the `SfKanban` component. To prevent a specific column from being resized, set the `AllowResizing` property to `false` on the corresponding `KanbanColumn`.

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowResizing="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowResizing="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
</SfKanban>
```

## Column resizing events

Use the `Resizing` and `Resized` events to respond before and after a column resize:

| Event | Event arguments | Description |
| --- | --- | --- |
| `Resizing` | `ColumnResizingEventArgs` | Occurs before a column is resized. |
| `Resized` | `ColumnResizedEventArgs` | Occurs after resizing is complete and the new column width has been applied. The event arguments provide the updated width and identify the resized column. |

Handle these events through `KanbanEvents`:

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowResizing="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanEvents TValue="TasksModel"
                  Resizing="@OnColumnResizing"
                  Resized="@OnColumnResized">
    </KanbanEvents>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
</SfKanban>

@code {
    private void OnColumnResizing(ColumnResizingEventArgs args)
    {
        // Handle the column before its width is changed.
    }

    private void OnColumnResized(ColumnResizedEventArgs args)
    {
        // Use the event arguments to inspect the resized column and its new width.
    }

    public class TasksModel
    {
        public string? Id { get; set; }
        public string? Title { get; set; }
        public string? Status { get; set; }
        public string? Summary { get; set; }
    }

    public List<TasksModel> Tasks = new List<TasksModel>()
    {
        new TasksModel { Id = "Task 1", Title = "BLAZ-29001", Status = "Open", Summary = "Analyze the new requirements gathered from the customer." },
        new TasksModel { Id = "Task 2", Title = "BLAZ-29002", Status = "Open", Summary = "Show the retrieved data from the server in grid control." },
        new TasksModel { Id = "Task 3", Title = "BLAZ-29003", Status = "InProgress", Summary = "Improve application performance" },
        new TasksModel { Id = "Task 4", Title = "BLAZ-29004", Status = "Testing", Summary = "Fix the issues reported by the customer." },
        new TasksModel { Id = "Task 5", Title = "BLAZ-29005", Status = "Testing", Summary = "Fix the issues reported in Safari browser." },
        new TasksModel { Id = "Task 6", Title = "BLAZ-29006", Status = "Close", Summary = "Analyze SQL server 2008 connection." },
        new TasksModel { Id = "Task 7", Title = "BLAZ-29007", Status = "Close", Summary = "Analyze grid control." },
        new TasksModel { Id = "Task 8", Title = "BLAZ-29008", Status = "Close", Summary = "Stored procedure for initial data binding of the grid." }
    };
}
```