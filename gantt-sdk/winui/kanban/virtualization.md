---
layout: post
title: Virtualization in WinUI Kanban Board | Syncfusion<sup>®</sup>
description: Learn about Layout Virtualization support in Syncfusion<sup>®</sup> WinUI Kanban Board and how the EnableVirtualization property improves performance with a large number of cards.
platform: gantt-sdk
control: SfKanban
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Layout Virtualization in WinUI Kanban Board

The WinUI Kanban Board control supports layout virtualization to improve scrolling and drag-and-drop responsiveness on boards with a large number of cards. When it is enabled, only the cards that intersect the visible viewport of a column, along with a small buffer above and below it, participate in the measure and arrange passes. Cards outside this area keep their place in the column but are not laid out until they are scrolled near the viewport.

Layout virtualization is enabled using the following property:

* `EnableVirtualization` - Used to enable or disable layout virtualization in the Kanban Board. The default value is `false`, in which case all the cards are laid out as usual.

API Reference:
TODO_API_URL

## Prerequisites

Before using virtualization, create a Kanban Board with the columns and the data source by following the [Getting Started](/gantt-sdk/winui/kanban/getting-started) topic.

## Enable virtualization

To enable layout virtualization, set the `EnableVirtualization` property to `true`. The property can also be changed at runtime, and the columns switch between the virtualized and the regular layout automatically.

The `EnableVirtualization` property is used to enable or disable layout virtualization.

API Reference:
TODO_API_URL

{% tabs %}
{% highlight XAML hl_lines="2" %}

<kanban:SfKanban x:Name="kanban"
                 EnableVirtualization="True"
                 ItemsSource="{Binding Cards}"
                 ColumnMappingPath="Category"
                 AutoGenerateColumns="False">
    <kanban:KanbanColumn Title="Open"
                         Categories="Open"/>
    <kanban:KanbanColumn Title="In Progress"
                         Categories="In Progress"/>
    <kanban:KanbanColumn Title="Done"
                         Categories="Done"/>
    <kanban:SfKanban.DataContext>
        <local:ViewModel/>
    </kanban:SfKanban.DataContext>
</kanban:SfKanban>

{% endhighlight %}
{% highlight C# hl_lines="2 5" %}

this.kanban.ItemsSource = new ViewModel().Cards;
this.kanban.EnableVirtualization = true;

// Disable layout virtualization.
this.kanban.EnableVirtualization = false;

{% endhighlight %}
{% highlight c# tabtitle="CardDetails.cs" %}

public class CardDetails
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? Category { get; set; }
}

{% endhighlight %}
{% highlight c# tabtitle="ViewModel.cs" %}

public class ViewModel
{
    public ViewModel()
    {
        this.Cards = new ObservableCollection<CardDetails>();

        for (int i = 1; i <= 5000; i++)
        {
            this.Cards.Add(new CardDetails()
            {
                Title = "Task - " + i,
                Description = "Description of task " + i + ".",
                Category = i % 3 == 0 ? "Done" : (i % 2 == 0 ? "In Progress" : "Open")
            });
        }
    }

    public ObservableCollection<CardDetails> Cards { get; set; }
}

{% endhighlight %}
{% endtabs %}

## Output

images/virtualization/virtualization-in-winui-kanban.png

## Virtualization behavior

Layout virtualization is applied to the cards of each column based on the visible area of the column.

* **UI (layout) virtualization** - The cards that intersect the viewport, plus a buffer of one viewport height above and below it, are measured and arranged. The remaining cards are not measured or arranged.
* **Card virtualization** - The cards that are not laid out stay in the column and in the visual tree, so the scroll extent, scroll bar, card order, and card indexes remain the same as without virtualization. The visible area is updated while scrolling, so the cards that come near the viewport are laid out on demand.
* **Drag and drop** - The card being dragged and its drop placeholder are always laid out, so drag and drop works with the exact position of the card.
* **Data virtualization** - Not supported. All the items in the [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) are still created and kept in memory, and the data is not loaded on demand.

N> Layout virtualization reduces the layout work of the control. It does not create or release the cards on demand.

## Supported scenarios

Layout virtualization works with the following features, and their behavior is the same as without virtualization.

* Card drag and drop between columns and within a column.
* Single and multiple card selection.
* [Searching](/gantt-sdk/winui/kanban/searching) and [filtering](/gantt-sdk/winui/kanban/filtering) of cards.
* [Sorting](/gantt-sdk/winui/kanban/sorting) of cards.
* Adding, removing, and updating items in the [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) collection.
* Custom card templates.

## Unsupported scenarios

Layout virtualization is not applied in the following scenarios.

* When [swimlanes](/gantt-sdk/winui/kanban/swimlane) are configured in the control. The cards are laid out as usual even if `EnableVirtualization` is `true`.
* When the `EnableVirtualization` property is `false`, which is the default value.

## Performance guidelines

* Enable virtualization for boards that have a large number of cards in a column, for example, hundreds or thousands of cards. It is not required for boards with only a few cards.
* The improvement depends on the number of cards and the complexity of the card template. Boards with complex card templates benefit the most, since fewer cards are measured and arranged.
* Virtualization improves the layout time, scrolling, and drag-and-drop responsiveness. The memory usage is the same as without virtualization, because the cards are still created. For very large data sets, load or filter the data in the view model, or use [filtering](/gantt-sdk/winui/kanban/filtering) and [searching](/gantt-sdk/winui/kanban/searching) to reduce the number of displayed cards.
* The height of the cards that are not laid out yet is estimated until they are scrolled near the viewport. When the card heights vary, the size of the scroll bar thumb may change slightly while scrolling.

## Events

The Kanban Board does not provide any event for virtualization.

## API reference

### Properties

#### EnableVirtualization

Gets or sets a value indicating whether layout virtualization is enabled. The default value is `false`. Virtualization is applied only when swimlanes are not configured.

API Reference:
TODO_API_URL

### Methods

The Kanban Board does not expose any public method for virtualization.

### Events

The Kanban Board does not expose any event for virtualization.

## Related Topics

- [Getting Started](/gantt-sdk/winui/kanban/getting-started)
- [Columns](/gantt-sdk/winui/kanban/columns)
- [Card Customization](/gantt-sdk/winui/kanban/cards)
- [Swimlane](/gantt-sdk/winui/kanban/swimlane)
- [Sorting](/gantt-sdk/winui/kanban/sorting)
- [Searching](/gantt-sdk/winui/kanban/searching)
- [Filtering](/gantt-sdk/winui/kanban/filtering)
- [Virtualization](/gantt-sdk/winui/kanban/virtualization)
