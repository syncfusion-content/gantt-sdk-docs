---
layout: post
title: Searching in WinUI Kanban Board | Syncfusion<sup>®</sup>
description: Learn about Searching support in Syncfusion<sup>®</sup> WinUI Kanban Board, including the SearchText and SearchFields properties and the ClearSearch method.
platform: gantt-sdk
control: SfKanban
documentation: ug
appliesto: UI Component Suite, Gantt SDK
---

# Searching in WinUI Kanban Board

The WinUI Kanban Board control supports searching, which helps you quickly find the cards that contain a given text. Cards that do not match the search text are hidden, and the matching cards remain in their original column and swimlane. Searching only changes the cards that are displayed. The [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) collection is never modified.

Searching is configured using the following properties and method:

* [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) - Used to specify the text to search in the cards. The default value is `string.Empty`, in which case all the cards are displayed.
* [`SearchFields`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchFields) - Used to specify the card fields that take part in the search. The default value is a collection that contains `Title` and `Description`.
* [`ClearSearch`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ClearSearch) - Used to clear the search text and display all the cards again.

## Prerequisites

Before using searching, create a Kanban Board with the columns and the data source by following the [Getting Started](/gantt-sdk/winui/kanban/getting-started) topic.

## Enable searching

To search the cards, assign the text to the [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property. The cards are filtered each time the value changes.

The [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property is used to specify the search value.

{% tabs %}
{% highlight XAML hl_lines="12 15" %}

<Grid>
    <Grid.RowDefinitions>
        <RowDefinition Height="Auto"/>
        <RowDefinition Height="*"/>
    </Grid.RowDefinitions>
    <Grid.DataContext>
        <local:ViewModel/>
    </Grid.DataContext>
    <TextBox x:Name="searchBox"
             Margin="10"
             PlaceholderText="Search cards"
             TextChanged="OnSearchTextChanged"/>
    <kanban:SfKanban x:Name="kanban"
                     Grid.Row="1"
                     SearchText=""
                     ItemsSource="{Binding Cards}"
                     ColumnMappingPath="Category"
                     AutoGenerateColumns="False">
        <kanban:KanbanColumn HeaderText="Open"
                             Categories="Open"/>
        <kanban:KanbanColumn HeaderText="In Progress"
                             Categories="In Progress"/>
        <kanban:KanbanColumn HeaderText="Done"
                             Categories="Done"/>
    </kanban:SfKanban>
</Grid>

{% endhighlight %}
{% highlight C# hl_lines="3" %}

private void OnSearchTextChanged(object sender, TextChangedEventArgs e)
{
    this.kanban.SearchText = this.searchBox.Text;
}

{% endhighlight %}

{% highlight c# tabtitle="ViewModel.cs" %}

public class ViewModel
{
    public ViewModel()
    {
        this.Cards = new ObservableCollection<KanbanModel>()
        {
            new KanbanModel() { Title = "Login page crash", Description = "Fix the crash on the login page.", Category = "Open", Assignee = "Nancy", Tags = new List<string> { "Bug", "UI" } },
            new KanbanModel() { Title = "Payment API", Description = "Integrate the payment gateway API.", Category = "In Progress", Assignee = "Andrew", Tags = new List<string> { "Feature", "API" } },
            new KanbanModel() { Title = "Report export", Description = "Export the report to PDF format.", Category = "In Progress", Assignee = "Nancy", Tags = new List<string> { "Feature" } },
            new KanbanModel() { Title = "Slow dashboard", Description = "Analyze the dashboard loading bug.", Category = "Open", Assignee = "Janet", Tags = new List<string> { "Bug", "Performance" } },
            new KanbanModel() { Title = "Release notes", Description = "Prepare the notes for the release.", Category = "Done", Assignee = "Andrew", Tags = new List<string> { "Docs" } },
        };
    }

    public ObservableCollection<KanbanModel> Cards { get; set; }
}

{% endhighlight %}
{% endtabs %}

## Output

![WinUI Kanban Searching](images/searching/searching-in-winui-kanban.gif)

## Search programmatically

The search can be performed, updated, and cleared from code at any time.

### Perform a search

Assign a value to the [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property to display only the cards that contain the text.

{% tabs %}
{% highlight C# hl_lines="2" %}

this.kanban.ItemsSource = new ViewModel().Cards;
this.kanban.SearchText = "bug";

{% endhighlight %}
{% endtabs %}

### Update the search text

Assign a new value to the [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property to refresh the search result. The cards are filtered again with the new text.

{% tabs %}
{% highlight C# hl_lines="2" %}

this.kanban.SearchText = "bug";
this.kanban.SearchText = "payment";

{% endhighlight %}
{% endtabs %}

### Clear the search

The [`ClearSearch`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ClearSearch) method is used to clear the search text. It resets the [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property to `string.Empty` and displays all the cards again. Assigning `string.Empty` to the [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property gives the same result.

{% tabs %}
{% highlight C# hl_lines="2" %}

// Clear the search and display all the cards.
this.kanban.ClearSearch();

{% endhighlight %}
{% endtabs %}

## Customize the search fields

By default, the search is performed on the `Title` and `Description` fields. To search on other fields, such as `Assignee` or `Tags`, assign the field names to the [`SearchFields`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchFields) property. The field names must match the property names of the data model in the [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource), and they are read from both the [KanbanModel](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.KanbanModel.html) and custom data models.

The [`SearchFields`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchFields) property is used to specify the fields that take part in the search.

{% tabs %}
{% highlight C# hl_lines="2 3" %}

this.kanban.ItemsSource = new ViewModel().Cards;
this.kanban.SearchFields = new List<string> { "Title", "Description", "Assignee", "Tags" };
this.kanban.SearchText = "nancy";

{% endhighlight %}
{% endtabs %}

N> A card is displayed when any one of the specified fields contains the search text. When the [`SearchFields`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchFields) collection is empty, no card matches an active search.

## Bind the search text with a view model

The [`SearchText`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchText) property is a dependency property, so it can be bound to a property of the view model to follow the MVVM pattern.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<kanban:SfKanban x:Name="kanban"
                 SearchText="{Binding SearchKeyword}"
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

{% endhighlight %}
{% highlight c# tabtitle="SearchViewModel.cs" %}

public class SearchViewModel : ViewModel, INotifyPropertyChanged
{
    private string searchKeyword = string.Empty;

    public event PropertyChangedEventHandler? PropertyChanged;

    public string SearchKeyword
    {
        get { return this.searchKeyword; }
        set
        {
            this.searchKeyword = value;
            this.PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(SearchKeyword)));
        }
    }
}

{% endhighlight %}
{% endtabs %}

## Search behavior

* **Case sensitivity** - The search is not case-sensitive. The text `BUG` matches `bug` and `Bug`.
* **Partial match** - A card matches when a search field contains the search text anywhere in its value. The text `pay` matches `Payment API`.
* **Column behavior** - The matching cards stay in their original columns. Columns that do not contain a matching card are displayed without cards. The columns, swimlanes, and the [ItemsSource](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_ItemsSource) are not changed.
* **Card behavior** - A card is displayed when any field in [`SearchFields`](https://help.syncfusion.com/cr/winui/Syncfusion.UI.Xaml.Kanban.SfKanban.html#Syncfusion_UI_Xaml_Kanban_SfKanban_SearchFields) contains the text. For fields that hold a collection of strings, such as `Tags`, the card matches when any entry contains the text. Fields that do not exist in the data model are ignored.
* **Drag and drop** - A card that is moved to another column using drag and drop remains visible while the search is active.
* **Combining with filters** - When both the search and the [filters](/gantt-sdk/winui/kanban/filtering) are active, a card must satisfy both of them to be displayed. Clearing the search does not clear the filters.