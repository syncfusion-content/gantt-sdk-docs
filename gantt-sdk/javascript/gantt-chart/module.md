---
layout: post
title: Modules in JavaScript Gantt Chart | Syncfusion
description: Learn how to inject and enable JavaScript Gantt Chart modules for editing, filtering, sorting, toolbar actions, and data export features.
keywords: javascript gantt modules, feature modules, optional modules, providers, dependency injection, syncfusion gantt
canonical: https://help.syncfusion.com/gantt-sdk/javascript/gantt-chart/module
platform: gantt-sdk
control: Modules - Gantt Chart
documentation: ug
domainurl: https://help.syncfusion.com/gantt-sdk
appliesto: UI Component Suite, Gantt SDK
---

# Feature Modules with Dependency Injection in JavaScript Gantt Chart

The modules that are available in Gantt are as follows.

| Module                                                                                   | Description                                          |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [Sort](https://ej2.syncfusion.com/javascript/documentation/api/gantt/sort)               | Inject this module to use sorting feature.           |
| [Filter](https://ej2.syncfusion.com/javascript/documentation/api/gantt/filter)           | Inject this module to use filtering feature.         |
| [Reorder](https://ej2.syncfusion.com/vue/documentation/api/grid/reorder)                 | Inject this module to use reorder feature.           |
| [ExcelExport](https://ej2.syncfusion.com/documentation/api/gantt#excelexportmodule)      | Inject this module to use excel export feature.      |
| [PdfExport](https://ej2.syncfusion.com/documentation/api/gantt#pdfexportmodule)          | Inject this module to use PDF export feature.        |
| [RowDD](https://ej2.syncfusion.com/javascript/documentation/api/gantt/rowDD)             | Inject this module to use row drag and drop feature. |
| `Resize`                                                                                 | Inject this module to use resize feature.            |
| [Toolbar](https://ej2.syncfusion.com/javascript/documentation/api/gantt#toolbar)         | Inject this module to use toolbar feature.           |
| [Edit](https://ej2.syncfusion.com/javascript/documentation/api/gantt/edit)               | Inject this module is use editing feature.           |
| [Selection](https://ej2.syncfusion.com/javascript/documentation/api/gantt/selection)     | Inject this module to use selection feature.         |
| [DayMarkers](https://ej2.syncfusion.com/javascript/documentation/api/gantt/dayMarkers)   | Inject this module to use event markers.             |
| [ContextMenu](https://ej2.syncfusion.com/javascript/documentation/api/gantt/contextMenu) | Inject this module to use context menu feature.      |
| [ColumnMenu](https://ej2.syncfusion.com/javascript/documentation/api/gantt/columnMenu)   | Inject this module to use column menu feature.       |
| [VirtualScroll](https://ej2.syncfusion.com/documentation/api/gantt#virtualscrollmodule)  | Inject this module to use virtual scroll feature.    |
| [CriticalPath](https://ej2.syncfusion.com/documentation/api/gantt#criticalpathmodule)    | Inject this module to use critical path feature.     |
| [SCurve](https://ej2.syncfusion.com/javascript/documentation/api/gantt#scurvemodule)     | Inject this module to display cumulative progress and duration curves. |
| [DomVirtualization](https://ej2.syncfusion.com/javascript/documentation/api/gantt#domVirtualizationModule)           | Inject this module to use dom virtualization feature. |
| [SCurve](https://ej2.syncfusion.com/javascript/documentation/api/gantt#scurvemodule)     | Inject this module to display cumulative progress and duration curves. |
| [ProgressLine](https://ej2.syncfusion.com/javascript/documentation/api/gantt#progresslinemodule) | Inject this module to use progress line feature. |

These modules should be injected into the Gantt using the **Gantt.Inject** method.
