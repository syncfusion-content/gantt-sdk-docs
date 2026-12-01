---
layout: post
title: Editing Tasks in JavaScript Gantt Chart | Syncfusion
description: Learn to edit tasks in Syncfusion JavaScript Gantt Chart using dialogs, inline editing, and taskbar interactions for flexible project task management updates.
keywords: javascript gantt edit task, inline editing, edit dialog, task update, edit mode, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/javascript/gantt-chart/managing-tasks/editing-tasks
platform: gantt-sdk
control: Editing Tasks - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Editing Task Properties and Information in JavaScript Gantt Chart

The editing feature can be enabled in the Gantt control by enabling the [editSettings.allowEditing](https://ej2.syncfusion.com/javascript/documentation/api/gantt/editSettings#allowediting) and [editSettings.allowTaskbarEditing](https://ej2.syncfusion.com/javascript/documentation/api/gantt/editSettings#allowtaskbarediting) properties.

The following editing options are available to update the tasks in the Gantt chart:

- Cell
- Dialog
- Taskbar
- Dependency links

## Cell editing

By setting the edit mode to auto using the [editSettings.mode](https://ej2.syncfusion.com/javascript/documentation/api/gantt/editSettings#mode) property, the tasks can be edited through TreeGrid cells by double-clicking.

> **Note:** If the [Edit](https://ej2.syncfusion.com/javascript/documentation/api/gantt#editmodule) module is not injected, you cannot edit the tasks through TreeGrid cells.

The following code example shows you how to enable the cell editing in Gantt control.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs10/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs10/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs10" %}

> **Note:** When the edit mode is set to `Auto`, on performing double-click action on TreeGrid side, the cells will be changed to editable mode. On performing double-click action on chart side, the edit dialog will appear for editing the task details.

## Dialog editing

Modify the task details through the edit dialog by setting the edit [mode](https://ej2.syncfusion.com/javascript/documentation/api/gantt/editSettings#mode) to `Dialog`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs11/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs11/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/getting-started-cs11" %}

> **Note:** In dialog editing mode, the edit dialog appears when performing double-click action on both TreeGrid or Gantt chart sides.

### Sections or tabs in dialog

In the Gantt dialog, you can define the required tabs or editing sections using the [addDialogFields](https://ej2.syncfusion.com/javascript/documentation/api/gantt#adddialogfields) and [editDialogFields](https://ej2.syncfusion.com/javascript/documentation/api/gantt#editdialogfields) properties. Every tab is defined using the [type](https://ej2.syncfusion.com/javascript/documentation/api/gantt/dialogFieldType) property.

The notes tab is not displayed by default when the component is initially loaded. To enable the tab, map [taskFields.notes](https://ej2.syncfusion.com/javascript/documentation/api/gantt/taskFields#notes) to the corresponding data source field. In addition, inject the `NotesEditor` module by calling `Gantt.Inject(NotesEditor)` to provide note-editing functionality within the Gantt component.

To display an editor toolbar inside the notes tab, define the notes column explicitly and set the [disableHtmlEncode](https://ej2.syncfusion.com/javascript/documentation/api/gantt/column#disablehtmlencode) property to **true**. This allows the formatted note content to be rendered correctly and enables toolbar support within the editor.

This configuration ensures that the notes tab is available and that note content can be viewed and edited with text formatting capabilities.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs2" %}

### Limiting data fields in general tab

In the Gantt dialog, you can make only specific data source fields visible for editing by using the [addDialogFields](https://ej2.syncfusion.com/javascript/documentation/api/gantt#adddialogfields) and [editDialogFields](https://ej2.syncfusion.com/javascript/documentation/api/gantt#editdialogfields) properties. The data fields are defined with [type](https://ej2.syncfusion.com/javascript/documentation/api/gantt/addDialogFieldSettings#type) and [fields](https://ej2.syncfusion.com/javascript/documentation/api/gantt/addDialogFieldSettings#fields) properties.

> **Note:** You can also define custom fields in the add/edit dialog General tab using the [fields](https://ej2.syncfusion.com/javascript/documentation/api/gantt/addDialogFieldSettings#fields) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs3" %}

## Task dependencies

In the Gantt control, you can update the dependencies between the tasks and link the tasks interactively. The task dependencies can be mapped from the data source using the [dependency](https://ej2.syncfusion.com/javascript/documentation/api/gantt/taskFields#dependency) property.

You can update the task dependencies using the following ways:

- Mouse interactions: Using connector points in the taskbar, you can perform drag and drop action to create task dependency links.
- Edit dialog: Create or remove the task dependencies using the `Dependency` tab in the edit dialog.
- Cell editing: Create or remove the task links using cell editing.

The following code example demonstrates how to enable task dependency editing in the Gantt chart using the [editSettings](https://ej2.syncfusion.com/javascript/documentation/api/gantt/editSettings) property.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs6/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs6/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/editing-cs6" %}

![Alt text](../images/user-interaction.png)

Updating with mouse interaction action

![Alt text](../images/cell-edit.png)

Updating with cell edit

![Alt text](../images/dialog.png)

Updating with dialog

`Note:` When the edit mode is set to `Auto`, on performing double-click action on TreeGrid side, the cells will be changed to editable mode and on performing double-click action on chart side, the edit dialog will appear for editing the task details.

## Update task values using method

Tasks' value can be dynamically updated by using the [updateRecordByID](https://ej2.syncfusion.com/javascript/documentation/api/gantt#updaterecordbyid) method. You can call this method on any custom action. The following code example shows how to use this method to update a task.

> NOTE: Using the [updateRecordByID](https://ej2.syncfusion.com/javascript/documentation/api/gantt#updaterecordbyid) method, you cannot update the task ID value.

![Edit action](../images/edit-action.png)

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/updateRecordById-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/gantt-sdk/javascript/gantt-chart/updateRecordById-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/gantt-sdk/javascript/gantt-chart/updateRecordById-cs1" %}

![Delete action](../images/delete-action.png)
