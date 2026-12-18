---
layout: post
title: Filtering in WPF Kanban Board | Syncfusion<sup>®</sup>
description: Learn how to filter cards in the Syncfusion® WPF Kanban Board using KanbanFilterCriteria, Filters, match modes, and ClearFilters.
platform: gantt-sdk
control: SfKanban
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Filtering in WPF Kanban Board

The WPF Kanban Board control supports filtering, which displays only the cards whose field values satisfy the specified conditions, for example, the cards assigned to a person or the cards that carry a tag. Filtering is applied to the cards of all the columns and swimlanes. It only changes the cards that are displayed. The [ItemsSource](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) collection is never modified.

Filtering is configured using the following members:

* [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) - A collection of [`KanbanFilterCriteria`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html) that holds the active filter conditions. The default value is an empty collection, in which case all the cards are displayed.
* [`KanbanFilterCriteria`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html) - Defines a single filter condition using the [`Field`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Field), [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value), and [`Match`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Match) properties.
* [`ClearFilters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ClearFilters) - Used to remove all the filter conditions and display all the cards again.


## Prerequisites

Before using filtering, create a Kanban Board with the columns and the data source by following the [Getting Started](/gantt-sdk/wpf/kanban/getting-started) topic.

## Apply filter

To filter the cards, add a [`KanbanFilterCriteria`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html) to the [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) collection. The [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) collection is read-only, so add the conditions to the existing collection instead of assigning a new collection. The cards are updated each time the collection changes.

The [`KanbanFilterCriteria`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html) class has the following properties:

* [`Field`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Field) - Name of the card field to filter on. The name must match a property of the data model in the [ItemsSource](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource), such as `Assignee` or `Tags`. The default value is `string.Empty`.
* [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value) - Value to compare with the field value of the card. The default value is `null`.
* [`Match`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Match) - Specifies how the value is compared. The default value is [`KanbanFilterMatch.Equals`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterMatch.html#fields).
   * [`Equals`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterMatch.html#fields) - The field value must be equal to the [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value). The comparison is case-sensitive.
   * [`Contains`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterMatch.html#fields) - The field value must contain the [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value). The comparison is not case-sensitive. For a field that holds a collection of strings, such as `Tags`, any entry that contains the [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value) is a match.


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
    public string Title { get; set; }
    public string Description { get; set; }
    public string Category { get; set; }
    public string Assignee { get; set; }
    public List<string> Tags { get; set; } = new List<string>();
}

{% endhighlight %}
{% highlight c# tabtitle="ViewModel.cs" %}

public class ViewModel
{
    public ViewModel()
    {
        this.Cards = new ObservableCollection<KanbanModel>()
        {
            new KanbanModel() { Title = "Login page crash", Description = "Fix the crash on the login page.", Category = "Open", Assignee = "Nancy", Tags = new string[] { "Bug", "UI" } },
            new KanbanModel() { Title = "Payment API", Description = "Integrate the payment gateway API.", Category = "In Progress", Assignee = "Andrew", Tags = new string[] { "Feature", "API" } },
            new KanbanModel() { Title = "Report export", Description = "Export the report to PDF format.", Category = "In Progress", Assignee = "Nancy", Tags = new string[] { "Feature" } },
            new KanbanModel() { Title = "Slow dashboard", Description = "Analyze the dashboard loading bug.", Category = "Open", Assignee = "Janet", Tags = new string[] { "Bug", "Performance" } },
            new KanbanModel() { Title = "Release notes", Description = "Prepare the notes for the release.", Category = "Done", Assignee = "Andrew", Tags = new string[] { "Docs" } },
        };
    }

    public ObservableCollection<KanbanModel> Cards { get; set; }
}

{% endhighlight %}
{% endtabs %}

## Output

![WPF Kanban Filtering](SfKanban_images/filtering-in-wpf-kanban.gif)

## Multiple filters

More than one condition can be added to the [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) collection. The conditions are combined using the following rules:

* Conditions on the **same field** are combined with OR. A card is displayed when it matches any one of those values.
* Conditions on **different fields** are combined with AND. A card is displayed only when it satisfies every field.
* A condition with an empty [`Field`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Field) or a `null` [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value) never matches.

The [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) collection is not required to be cleared before adding the conditions. Any change to the collection refreshes the cards.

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

Filters and the search are independent and work together. A card is displayed only when it matches the [`SearchText`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) and satisfies the [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters). Refer to [Searching](/gantt-sdk/wpf/kanban/searching) for more details.

{% tabs %}
{% highlight C# hl_lines="1 2" %}

this.kanban.Filters.Add(new KanbanFilterCriteria { Field = "Assignee", Value = "Nancy" });
this.kanban.SearchText = "login";

{% endhighlight %}
{% endtabs %}

N> The Kanban Board does not support custom predicates or user-defined filter expressions. Use the [`Field`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Field), [`Value`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Value), and [`Match`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html#Syncfusion_UI_Xaml_Kanban_KanbanFilterCriteria_Match) properties of the [`KanbanFilterCriteria`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.KanbanFilterCriteria.html) to define the conditions.

## Clear filter

The [`ClearFilters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ClearFilters) method is used to remove all the conditions from the [`Filters`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_Filters) collection and display all the cards again. The active [`SearchText`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) is not changed. To reset both, call the [`ClearSearch`](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ClearSearch) method also.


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
* The [ItemsSource](https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) and the data of the cards are not modified.
* A card that is moved to another column using drag and drop remains visible while the filter is active.
* A field that does not exist in the data model never matches.