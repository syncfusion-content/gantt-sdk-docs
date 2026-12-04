---
layout: post
title: Localization in .NET MAUI Kanban Board | Syncfusion
description: Learn about Localization support in Syncfusion® .NET MAUI Kanban Board by using .resx resource files and culture-specific resources.
platform: gantt-sdk
control: Kanban
documentation: ug
keywords: .net maui Kanban localization, sfKanban localization in .net maui, .net maui Kanban localization support, .net maui Kanban language settings, maui Kanban language support.
appliesto: UI Component Suite, Gantt SDK
---

# Localization in .NET MAUI Kanban Board

Localization translates application resources for specific cultures. Add resource files to localize [SfKanban](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Kanban.SfKanban.html).

## Setting CurrentUICulture for the application

Application culture can be changed by setting `CurrentUICulture` in the `App.xaml.cs` file.

{% tabs %}
{% highlight c# tabtitle="App.xaml.cs" hl_lines="1 2 9 15" %}

using Syncfusion.Maui.Kanban;
using System.Globalization;
using System.Resources;

public partial class App : Application
{
	public App()
	{
            InitializeComponent();
            CultureInfo.CurrentUICulture = new CultureInfo("fr-FR");
            // ResXPath => Full path of the resx file; For example : 
            // SfKanbanResources.ResourceManager = new ResourceManager
            // ("KanbanSample.Resources.SfKanban", Application.Current.GetType().Assembly);

            var ResXPath = "KanbanSample.Resources.SfKanban";
            SfKanbanResources.ResourceManager = new ResourceManager(ResXPath, Application.Current.GetType().Assembly);
            MainPage = new AppShell();
	}
}


{% endhighlight %}
{% endtabs %}

N> The required `resx` files with `Build Action` as `EmbeddedResource` (File name should contain culture code) into the `Resources` folder.

## Localize the application

To localize Kanban based on `CurrentUICulture` using resource files, follow these steps.

   1. Right-click the `Resources` folder, select **Add**, and then select **New Item**.

   2. In **Add New Item**, select **Resource File** and name the file `SfKanban.<culture name>.resx`. For example, use `SfKanban.fr-FR.resx` for French culture.

   3. The culture name indicates the name of the language and country.

   ![shows-the-name-of-resource-file-to-be-added-for-maui-Kanban](Localization_images/name_of_resource_file.png)

   4. Select **Add** to add the resource file to the **Resources** folder.

   ![shows-the-added-resource-file-for-french-language-in-maui-Kanban](Localization_images/shows-the-added-resource-file-for-french-language-in-maui-kanban.png)

   5. Add name/value pairs in the resource designer for `SfKanban.fr-FR.resx`, and set the values for the corresponding culture.

   ![shows-the-added-resource-file-name-value-pair-in-the-resource-designer-in-maui-kanban](Localization_images/shows-the-added-resource-file-name-value-pair-in-the-resource-designer-in-maui-Kanban.png)

Here, you can see how localization was performed for the Items and Min.
   ![example-for-localization](Localization_images/example_for_localization.png)
