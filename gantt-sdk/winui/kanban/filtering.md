---
layout: post
title: Filtering in WinUI Kanban Board | Syncfusion<sup>®</sup>
description: Learn about Filtering support in Syncfusion<sup>®</sup> WinUI Kanban Board, including KanbanFilterCriteria, the Filters collection, match modes, and the ClearFilters method.
platform: gantt-sdk
control: SfKanban
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Filtering in WinUI Kanban Board

The WinUI Kanban Board control supports filtering, which displays only the cards whose field values satisfy the specified conditions, for example, the cards assigned to a person or the cards that carry a tag. Filtering is applied to the cards of all the columns and swimlanes. It only changes the cards that are displayed. The [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) collection is never modified.

Filtering is configured using the following members:

* `Filters` - A collection of `KanbanFilterCriteria` that holds the active filter conditions. The default value is an empty collection, in which case all the cards are displayed.
* `KanbanFilterCriteria` - Defines a single filter condition using the `Field`, `Value`, and `Match` properties.
* `ClearFilters` - Used to remove all the filter conditions and display all the cards again.

API Reference:
TODO_API_URL

## Prerequisites

Before using filtering, create a Kanban Board with the columns and the data source by following the [Getting Started](/gantt-sdk/winui/kanban/getting-started) topic.

## Apply filter

To filter the cards, add a `KanbanFilterCriteria` to the `Filters` collection. The `Filters` collection is read-only, so add the conditions to the existing collection instead of assigning a new collection. The cards are updated each time the collection changes.

The `KanbanFilterCriteria` class has the following properties:

* `Field` - Name of the card field to filter on. The name must match a property of the data model in the [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource), such as `Assignee` or `Tags`. The default value is `string.Empty`.
* `Value` - Value to compare with the field value of the card. The default value is `null`.
* `Match` - Specifies how the value is compared. The default value is `KanbanFilterMatch.Equals`.
   * `Equals` - The field value must be equal to the `Value`. The comparison is case-sensitive.
   * `Contains` - The field value must contain the `Value`. The comparison is not case-sensitive. For a field that holds a collection of strings, such as `Tags`, any entry that contains the `Value` is a match.

API Reference:
TODO_API_URL

The following example filters the cards assigned to `Nancy` when the button is clicked.

{% tabs %}
{% highlight XAML hl_lines="10 11" %}

<Grid>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto"/>
        <RowDefinition Height="*"/>
    </Grid.RowDefinitions>
    <Grid.DataContext>
        <local:ViewModel/>
    </Grid.DataContext>
    <StackPanel Orientation="Horizontal" Margin="10">
        <Button Content="Nancy's cards" Click="OnFilterByAssignee"/>
        <Button Content="Clear filters" Click="OnClearFilters" Margin="10,0,0,0"/>
    </StackPanel>
    <kanban:SfKanban x:Name="kanban"
                     Grid.Row="1"
                     ItemsSource="{Binding Cards}"
                     ColumnMappingPath="Category"
                     AutoGenerateColumns="False">
        <kanban:KanbanColumn Title="Open"
                             Categories="Open"/>
        <kanban:KanbanColumn Title="In Progress"
                             Categories="In Progress"/>
        <kanban:KanbanColumn Title="Done"
                             Categories="Done"/>
    </kanban:SfKanban>
</Grid>

{% endhighlight %}
{% highlight C# hl_lines="3 4 5 6 7 8" %}

private void OnFilterByAssignee(object sender, RoutedEventArgs e)
{
    this.kanban.Filters.Add(new KanbanFilterCriteria
    {
        Field = "Assignee",
        Value = "Nancy",
        Match = KanbanFilterMatch.Equals
    });
}

private void OnClearFilters(object sender, RoutedEventArgs e)
{
    this.kanban.ClearFilters();
}

{% endhighlight %}
{% highlight c# tabtitle="CardDetails.cs" %}

public class CardDetails
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? Category { get; set; }
    public string? Assignee { get; set; }
    public List<string> Tags { get; set; } = new List<string>();
}

{% endhighlight %}
{% highlight c# tabtitle="ViewModel.cs" %}

public class ViewModel
{
    public ViewModel()
    {
        this.Cards = new ObservableCollection<CardDetails>()
        {
            new CardDetails() { Title = "Login page crash", Description = "Fix the crash on the login page.", Category = "Open", Assignee = "Nancy", Tags = new List<string> { "Bug", "UI" } },
            new CardDetails() { Title = "Payment API", Description = "Integrate the payment gateway API.", Category = "In Progress", Assignee = "Andrew", Tags = new List<string> { "Feature", "API" } },
            new CardDetails() { Title = "Report export", Description = "Export the report to PDF format.", Category = "In Progress", Assignee = "Nancy", Tags = new List<string> { "Feature" } },
            new CardDetails() { Title = "Slow dashboard", Description = "Analyze the dashboard loading bug.", Category = "Open", Assignee = "Janet", Tags = new List<string> { "Bug", "Performance" } },
            new CardDetails() { Title = "Release notes", Description = "Prepare the notes for the release.", Category = "Done", Assignee = "Andrew", Tags = new List<string> { "Docs" } },
        };
    }

    public ObservableCollection<CardDetails> Cards { get; set; }
}

{% endhighlight %}
{% endtabs %}

## Output

images/filtering/filtering-in-winui-kanban.png

## Multiple filters

More than one condition can be added to the `Filters` collection. The conditions are combined using the following rules:

* Conditions on the **same field** are combined with OR. A card is displayed when it matches any one of those values.
* Conditions on **different fields** are combined with AND. A card is displayed only when it satisfies every field.
* A condition with an empty `Field` or a `null` `Value` never matches.

The `Filters` collection is not required to be cleared before adding the conditions. Any change to the collection refreshes the cards.

### Filter on multiple values of a field

The following example displays the cards assigned to `Nancy` or `Andrew`.

{% tabs %}
{% highlight C# hl_lines="2 3" %}

this.kanban.ItemsSource = new ViewModel().Cards;
this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Assignee", Value = "Nancy" });
this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Assignee", Value = "Andrew" });

{% endhighlight %}
{% endtabs %}

### Filter on multiple fields

The following example displays only the cards that are assigned to `Nancy` and have a tag that contains `Bug`.

{% tabs %}
{% highlight C# hl_lines="2 3" %}

this.kanban.ItemsSource = new ViewModel().Cards;
this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Assignee", Value = "Nancy" });
this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Tags", Value = "Bug", Match = KanbanFilterMatch.Contains });

{% endhighlight %}
{% endtabs %}

### Combine filtering with searching

Filters and the search are independent and work together. A card is displayed only when it matches the `SearchText` and satisfies the `Filters`. Refer to [Searching](/gantt-sdk/winui/kanban/searching) for more details.

{% tabs %}
{% highlight C# hl_lines="1 2" %}

this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Assignee", Value = "Nancy" });
this.kanban.SearchText = "login";

{% endhighlight %}
{% endtabs %}

N> The Kanban Board does not support custom predicates or user-defined filter expressions. Use the `Field`, `Value`, and `Match` properties of the `KanbanFilterCriteria` to define the conditions.

## Clear filter

The `ClearFilters` method is used to remove all the conditions from the `Filters` collection and display all the cards again. The active `SearchText` is not changed. To reset both, call the `ClearSearch` method also.

API Reference:
TODO_API_URL

{% tabs %}
{% highlight C# hl_lines="2 5 6" %}

// Remove all the filters.
this.kanban.ClearFilters();

// Remove all the filters and the search.
this.kanban.ClearFilters();
this.kanban.ClearSearch();

{% endhighlight %}
{% endtabs %}

## Filter behavior

* The matching cards remain in their original columns and swimlanes.
* The [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) and the data of the cards are not modified.
* A card that is moved to another column using drag and drop remains visible while the filter is active.
* A field that does not exist in the data model never matches.

## Events

The Kanban Board does not provide any event for filtering. To react to a change in the filters, handle the `CollectionChanged` event of the `Filters` collection, since it is an `ObservableCollection<KanbanFilterCriteria>`.

{% tabs %}
{% highlight C# hl_lines="1" %}

this.kanban.Filters.CollectionChanged += OnFiltersCollectionChanged;

private void OnFiltersCollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
{
    // Update the status of the filters here.
}

{% endhighlight %}
{% endtabs %}

## API reference

### Properties

#### Filters

Gets the collection of `KanbanFilterCriteria` that is applied to the cards. The default value is an empty collection.

API Reference:
TODO_API_URL

#### KanbanFilterCriteria.Field

Gets or sets the name of the card field to filter on. The default value is `string.Empty`.

API Reference:
TODO_API_URL

#### KanbanFilterCriteria.Value

Gets or sets the value compared with the field value of the card. The default value is `null`.

API Reference:
TODO_API_URL

#### KanbanFilterCriteria.Match

Gets or sets how the `Value` is compared with the field value. The default value is `KanbanFilterMatch.Equals`.

API Reference:
TODO_API_URL

### Enumeration

#### KanbanFilterMatch

Specifies the comparison mode of a filter condition. The values are `Equals` and `Contains`.

API Reference:
TODO_API_URL

### Methods

#### ClearFilters

Signature: `public void ClearFilters()`

Removes all the filter conditions and displays all the cards again.

API Reference:
TODO_API_URL

### Events

The Kanban Board does not expose any event for filtering. Use the `CollectionChanged` event of the `Filters` collection to observe the changes.

## Related Topics

- [Getting Started](/gantt-sdk/winui/kanban/getting-started)
- [Columns](/gantt-sdk/winui/kanban/columns)
- [Card Customization](/gantt-sdk/winui/kanban/cards)
- [Swimlane](/gantt-sdk/winui/kanban/swimlane)
- [Sorting](/gantt-sdk/winui/kanban/sorting)
- [Searching](/gantt-sdk/winui/kanban/searching)
- [Filtering](/gantt-sdk/winui/kanban/filtering)
- [Virtualization](/gantt-sdk/winui/kanban/virtualization)
