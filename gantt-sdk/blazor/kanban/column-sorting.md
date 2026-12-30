---
layout: post
title: Column Sorting in Blazor Kanban | Syncfusion
description: Learn how to configure card sorting in Syncfusion Blazor Kanban, customize available sort options, and handle column sorting events.
keywords: blazor kanban column sorting, syncfusion kanban, sort columns
canonical: https://help.syncfusion.com/gantt-sdk/blazor/kanban/column-sorting
platform: gantt-sdk
control: Column Sorting - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Column Sorting in Blazor Kanban

Kanban Column sorting helps users organize cards within each column by a data field, such as priority or assignee. When enabled, users can choose a sort field and direction from the column header.

## Sorting cards within individual columns

In the Blazor Kanban, enable sorting across the board by setting the `AllowSorting` property to `true` on the `SfKanban` component. Disable sorting for a specific column by setting the `AllowSorting` property to `false` on the corresponding `KanbanColumn`. Use the `Fields` property of `KanbanSortSettings` to define the data fields available for sorting. Each `KanbanSortModel` specifies a data-source field and can optionally provide a display label for the sorting option.

| Setting | Description |
| --- | --- |
| `KanbanSortSettings.Fields` | Collection of `KanbanSortModel` items that defines the fields users can choose to sort cards. |
| `KanbanSortModel.Field` | Name of the card data-source field used to order cards. It must match a property in the card data. |
| `KanbanSortModel.Label` | Text displayed for the field in the sorting options. |

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowSorting="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })" AllowSorting="false"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanSortSettings Fields="@(new List<KanbanSortModel>
    {
        new() { Field = "Priority", Label = "Priority" },
        new() { Field = "Assignee", Label = "Assignee" },
        new() { Field = "RankId", Label = "Rank" }
    })">
    </KanbanSortSettings>
</SfKanban>
```

### Customize sorting menu options

Use a custom sorting-option template when the default label does not provide enough context. Set the `Template` property of `KanbanSortModel` to define the option's appearance. The template receives the associated `KanbanColumn` as its context.

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowSorting="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanSortSettings Fields="@(new List<KanbanSortModel>
    {
        new() { Field = "Assignee", Label = "Assignee", Template = AssigneeSortTemplate }
    })">
    </KanbanSortSettings>
</SfKanban>

@code {
    private RenderFragment<KanbanColumn> AssigneeSortTemplate => column => @<div>
        <span class="e-icons e-user"></span>
        <span>@column.HeaderText</span>
    </div>;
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

### Column sorting events

Sorting events let the application respond to a sort request at the appropriate point in the operation. Handle `ColumnSorting` to inspect a request before it is applied and optionally cancel it. Handle `ColumnSorted` after the cards have been sorted. Both event arguments identify the column, field, and sort direction.

| Event | Event arguments | Description |
| --- | --- | --- |
| `ColumnSorting` | `ColumnSortingEventArgs` | Occurs before sorting is applied. Set `Cancel` to `true` to prevent the requested sort. |
| `ColumnSorted` | `ColumnSortedEventArgs` | Occurs after sorting is applied, so the application can respond to the updated order. |

Both event argument types provide the affected `Column`, `Field`, and `Direction`. `ColumnSortingEventArgs` also provides `Cancel`, which you can set to `true` to stop the pending sort.

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban  TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowSorting="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanEvents TValue="TasksModel"
                  ColumnSorting="@OnColumnSorting"
                  ColumnSorted="@OnColumnSorted">
    </KanbanEvents>
    <KanbanSortSettings Fields="@SortFields" />
</SfKanban>

@code {
    private void OnColumnSorting(ColumnSortingEventArgs args)
    {
        if (args.Field == "Priority")
        {
            args.Cancel = true;
        }
    }
    private List<KanbanSortModel> SortFields = new()
    {
        new KanbanSortModel
        {
            Field = nameof(TasksModel.Summary),
            Label = "Summary"
        }
    };
    private void OnColumnSorted(ColumnSortedEventArgs args)
    {
        var column = args.Column;
        var field = args.Field;
        var direction = args.Direction;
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

### Sorting through method

Use the `SortColumnAsync` method when the application needs to sort a column in response to an action outside the built-in sorting menu. This method provides a programmatic way to apply sorting to a specific column by passing the column key, data field, and sort direction.

In the following code snippet, clicking an external button sorts the cards in a specific column using the `SortColumnAsync` method.

```cshtml
@using Syncfusion.Blazor.Kanban

<button @onclick="SortOpenColumn">Sort Open column</button>

<SfKanban @ref="KanbanRef" TValue="TasksModel" KeyField="Status"
          DataSource="@Tasks" AllowSorting="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanSortSettings Fields="@SortFields" />
</SfKanban>

@code {
    private SfKanban<TasksModel>? KanbanRef;

    private async Task SortOpenColumn()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.SortColumnAsync("Open", "Priority", SortDirection.Ascending);
        }
    }
    public class TasksModel
    {
        public string? Id { get; set; }
        public string? Title { get; set; }
        public string? Status { get; set; }
        public string? Summary { get; set; }
    }
    private List<KanbanSortModel> SortFields = new()
    {
        new KanbanSortModel
        {
            Field = nameof(TasksModel.Summary),
            Label = "Summary"
        }
    };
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

### Clear Sorting through method

Use the `ClearColumnSortAsync` method to remove a previously applied sort from a column. This method provides a programmatic way to clear sorting from a specific column or from all columns.

In the following code snippet, clicking an external button clears the sorting applied to a specific column or removes sorting from all columns using the `ClearColumnSortAsync` method.

```cshtml
@using Syncfusion.Blazor.Kanban

<button @onclick="ClearOpenColumnSort">Clear Open column sort</button>
<button @onclick="ClearAllColumnSorts">Clear all column sorts</button>

<SfKanban AllowSorting="true" @ref="KanbanRef" TValue="TasksModel" KeyField="Status" DataSource="@Tasks">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanSortSettings Fields="@SortFields" />
</SfKanban>

@code {
    private SfKanban<TasksModel>? KanbanRef;

    private async Task ClearOpenColumnSort()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ClearColumnSortAsync("Open");
        }
    }
    private List<KanbanSortModel> SortFields = new()
    {
        new KanbanSortModel
        {
            Field = nameof(TasksModel.Summary),
            Label = "Summary"
        }
    };
    private async Task ClearAllColumnSorts()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ClearColumnSortAsync();
        }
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

### Get a column's sorting state

Use `GetColumnSortState` to check whether a column is sorted and identify the sort currently applied. Pass the column key to retrieve a `ColumnSortState` containing `IsSorted`, `Field`, and `Direction`. When the column is not sorted, `Field` is `null`.

| Property | Description |
| --- | --- |
| `IsSorted` | Indicates whether sorting is applied to the column. |
| `Field` | Data field currently used for sorting, or `null` when the column is not sorted. |
| `Direction` | Current `SortDirection`; defaults to `Ascending`. |

```cshtml
@using Syncfusion.Blazor.Kanban

<button @onclick="ReadOpenColumnSort">Get Open column sort state</button>

<SfKanban @ref="KanbanRef" AllowSorting="true" TValue="TasksModel" KeyField="Status" DataSource="@Tasks">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
    <KanbanSortSettings Fields="@SortFields" />
</SfKanban>

@code {
    private SfKanban<TasksModel>? KanbanRef;
    private ColumnSortState? OpenColumnSortState;

    private void ReadOpenColumnSort()
    {
        if (KanbanRef is not null)
        {
            OpenColumnSortState = KanbanRef.GetColumnSortState("Open");
        }
    }
    private List<KanbanSortModel> SortFields = new()
    {
        new KanbanSortModel
        {
            Field = nameof(TasksModel.Summary),
            Label = "Summary"
        }
    };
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