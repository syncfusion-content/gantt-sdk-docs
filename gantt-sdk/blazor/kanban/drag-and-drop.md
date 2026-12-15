---
layout: post
title: Drag and Drop in Blazor Kanban | Syncfusion
description: Learn how to enable drag-and-drop interactions in Syncfusion Blazor Kanban to reorder cards and move tasks across columns.
keywords: blazor kanban drag and drop, syncfusion kanban, card movement, reordering
canonical: https://help.syncfusion.com/gantt-sdk/blazor/kanban/drag-and-drop
platform: gantt-sdk
control: Drag and Drop - Kanban
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Drag and Drop Operations in Blazor Kanban

Cards in the [Blazor Kanban Board](https://www.syncfusion.com/gantt-sdk/blazor-kanban-board) can be dragged and dropped across columns, within columns, across swimlane rows, or between Kanban boards and external components.
For guidance on configuring column properties, see [Columns](https://help.syncfusion.com/gantt-sdk/blazor/kanban/columns).

## Types of drag and drop in kanban

* Internal drag and drop
* External drag and drop

## Reorder columns

Column reordering is separate from dragging cards between columns. Set `AllowColumnDragAndDrop` to `true` on `SfKanban` to let users reorder column headers. Set it to `false` on a `KanbanColumn` to prevent that column from being dragged.

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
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

Handle these events through `KanbanEvents`:

```cshtml
@using Syncfusion.Blazor.Kanban

<SfKanban TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
    <KanbanEvents TValue="TasksModel"
                  ColumnDragStart="@OnColumnDragStart"
                  ColumnDropping="@OnColumnDropping"
                  ColumnDropped="@OnColumnDropped">
    </KanbanEvents>
    <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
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

### Reorder a column programmatically

Call `ReorderColumnAsync` to move a column from its current index to another index:

```cshtml
@using Syncfusion.Blazor.Kanban

<button @onclick="MoveColumn">Move column</button>

<SfKanban @ref="KanbanRef" TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
        <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
</SfKanban>

@code {
    private SfKanban<TasksModel>? KanbanRef;

    private async Task MoveColumn()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ReorderColumnAsync(0, 1);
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

### Reorder multiple columns programmatically

Call `ReorderColumnsAsync` with the indices of the columns to move and the target index:

```cshtml
@using Syncfusion.Blazor.Kanban

<button @onclick="MoveColumns">Move columns</button>

<SfKanban @ref="KanbanRef" TValue="TasksModel" KeyField="Status" DataSource="@Tasks" AllowColumnDragAndDrop="true">
    <KanbanColumns>
        <KanbanColumn HeaderText="Open" KeyField="@(new List<string>() { "Open" })"></KanbanColumn>
        <KanbanColumn HeaderText="In Progress" KeyField="@(new List<string>() { "InProgress" })"></KanbanColumn>
        <KanbanColumn HeaderText="Done" KeyField="@(new List<string>() { "Done" })"></KanbanColumn>
    </KanbanColumns>
        <KanbanCardSettings ContentField="Summary" HeaderField="Title"> </KanbanCardSettings>
</SfKanban>

@code {
    private SfKanban<TasksModel>? KanbanRef;

    private async Task MoveColumns()
    {
        if (KanbanRef is not null)
        {
            await KanbanRef.ReorderColumnsAsync(new List<int> { 0, 1 }, 2);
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

## Internal drag and drop

Allows the user to drag and drop the cards within the Kanban board. Internal drag-and-drop operations can be categorized into the following types:

* Card drag and drop
* Swimlane drag and drop

### Moving cards between columns

Users can reposition cards using drag-and-drop functionality. By default, the [AllowDragAndDrop](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.SfKanban-1.html#Syncfusion_Blazor_Kanban_SfKanban_1_AllowDragAndDrop) property is enabled on the Kanban board, which is used to change the card position from column to column or within the column.

A dotted border is added on Kanban cells except the dragged clone cells when dragging, which indicates the possible ways for dropping the cards into the cells.

In the following example, the drag and drop behavior is disabled on the Kanban board.

{% tabs %}
{% highlight cshtml tabtitle="Index.razor" %}

{% include_relative code-snippet/column-drag-drop.razor %}

{% endhighlight %}
{% endtabs %}

### Swimlane drag and drop

By default, cards cannot be dragged across swimlane rows. Enabling the `AllowDragAndDrop` property allows to drag the cards across the swimlane rows, which is specified inside [KanbanSwimlaneSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.SfKanban-1.html#Syncfusion_Blazor_Kanban_SfKanban_1_SwimlaneSettings) property.

{% tabs %}
{% highlight cshtml tabtitle="Index.razor" %}

{% include_relative code-snippet/swimlane-drag-drop.razor %}

{% endhighlight %}
{% endtabs %}

## External drag and drop

Allows the user to drag and drop the cards from one Kanban to another Kanban or Kanban to an external source and vice versa.

### Kanban to Kanban

Users can drag and drop cards between two Kanban boards. This can be achieved by specifying the [ExternalDropId](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.SfKanban-1.html#Syncfusion_Blazor_Kanban_SfKanban_1_ExternalDropId) property which is used to specify the id of the dropped Kanban element and the [DragStop](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.KanbanEvents-1.html#Syncfusion_Blazor_Kanban_KanbanEvents_1_DragStop) event which is used to delete the card on dragged Kanban and add the card on dropped Kanban using the [DeleteCard](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.SfKanban-1.html#Syncfusion_Blazor_Kanban_SfKanban_1_DeleteCardAsync__0_) and [AddCard](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Kanban.SfKanban-1.html#Syncfusion_Blazor_Kanban_SfKanban_1_AddCardAsync__0_System_Int32_) public methods.

In the following example, a card can be dragged from one Kanban and dropped into another Kanban using the `DragStop` event.

{% tabs %}
{% highlight cshtml tabtitle="Index.razor" %}

{% include_relative code-snippet/kanban-to-kanban.razor %}

{% endhighlight %}
{% endtabs %}

### Kanban to Schedule

Users can drag cards from the Kanban board and drop them into the Schedule component.

In the following sample, the data is removed from the Kanban board using the `DeleteCard` public method at the [OnActionBegin](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Schedule.ScheduleEvents-1.html#Syncfusion_Blazor_Schedule_ScheduleEvents_1_OnActionBegin) event of Schedule component and added to the Schedule component at Kanban `DragStop` event when dragging and dropping the card to the Schedule.

{% tabs %}
{% highlight cshtml tabtitle="Index.razor" %}

{% include_relative code-snippet/kanban-to-schedule.razor %}

{% endhighlight %}

{% highlight c# tabtitle="Data.cs" %}

{% include_relative code-snippet/kanban-schedule-data.cs %}

{% endhighlight %}
​​​​​​​{% endtabs %}
