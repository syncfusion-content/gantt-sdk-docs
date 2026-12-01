import * as React from "react";
import * as ReactDOM from "react-dom";
import { GanttComponent, Inject, Edit, Selection, Toolbar, ToolbarItem, ActionBeginArgs, ActionCompleteArgs, TaskFieldsModel, EditSettingsModel, Columns, NotesEditor } from "@syncfusion/ej2-react-gantt";
import { CheckBox } from "@syncfusion/ej2-buttons";
import { TextBox, NumericTextBox, MaskedTextBox } from "@syncfusion/ej2-inputs";
import { DatePicker, DateTimePicker } from "@syncfusion/ej2-calendars";
import { DropDownList } from "@syncfusion/ej2-dropdowns";

import { data } from "./datasource";

function App() {

  let ganttInstance: GanttComponent | null = null;
  let divElement: HTMLElement | null = null;

  const inputs: any = {
    booleanedit: CheckBox,
    dropdownedit: DropDownList,
    datepickeredit: DatePicker,
    datetimepickeredit: DateTimePicker,
    maskededit: MaskedTextBox,
    numericedit: NumericTextBox,
    stringedit: TextBox
  };

  const taskSettings: TaskFieldsModel = {
    id: "TaskID",
    name: "TaskName",
    startDate: "StartDate",
    endDate: "EndDate",
    duration: "Duration",
    progress: "Progress",
    parentID: "ParentID"
  };

  const editSettings: EditSettingsModel = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: "Dialog"
  };

  const editDialogFields = [
    { type: "General", headerText: "General" },
    { type: "Dependency" },
    { type: "Resources" },
    { type: "Notes" }
  ];

  const addDialogFields = [
    { type: "General", headerText: "General" },
    { type: "Dependency" },
    { type: "Resources" },
    { type: "Notes" }
  ];

  const columns: Columns[] = [
    { field: "TaskID", headerText: "Task ID", textAlign: "Left", width: "100" },
    { field: "TaskName", headerText: "Task Name", width: "250" },
    { field: "StartDate", headerText: "Start Date", width: "150" },
    { field: "EndDate", headerText: "End Date", width: "150" },
    { field: "Duration", headerText: "Duration", width: "150" },
    { field: "Progress", headerText: "Progress", width: "150" },
    { field: "Priority", headerText: "Custom Field", width: "150" }
  ];

  const toolbar: ToolbarItem[] = [
    "Add",
    "Edit",
    "Delete",
    "Update",
    "Cancel",
    "ExpandAll",
    "CollapseAll"
  ];

  function actionBegin(args: ActionBeginArgs): void {
    if (args.requestType === "beforeOpenEditDialog" ||
      args.requestType === "beforeOpenAddDialog") {

      const column: any = ganttInstance!.columnByField["Priority"];

      divElement = ganttInstance!.createElement("div", {
        className: "e-edit-form-column"
      }) as HTMLElement;

      const inputElement = ganttInstance!.createElement("input", {
        attrs: {
          type: "text",
          id: ganttInstance!.controlId + column.field,
          name: column.field,
          title: column.field
        }
      });

      divElement.appendChild(inputElement as HTMLElement);

      const inputOptions = {
        enabled: true,
        floatLabelType: "Auto",
        placeholder: "Priority",
        value: (args.rowData as any).Priority
      };

      const editorType = inputs[column.editType];
      const inputObj = new editorType(inputOptions);
      inputObj.appendTo(inputElement as HTMLElement);
    }
  }

  function actionComplete(args: ActionCompleteArgs): void {
    if (args.requestType === "openEditDialog" ||
      args.requestType === "openAddDialog") {

      const generalTab = document.getElementById(
        ganttInstance!.controlId + "GeneralTabContainer"
      );

      if (generalTab && divElement) {
        generalTab.appendChild(divElement);
      }
    }
  }

  return (
    <GanttComponent
      height="430px"
      dataSource={data}
      taskFields={taskSettings}
      editSettings={editSettings}
      editDialogFields={editDialogFields}
      addDialogFields={addDialogFields}
      columns={columns}
      toolbar={toolbar}
      actionBegin={actionBegin}
      actionComplete={actionComplete}
      ref={(g) => (ganttInstance = g)}
    >
      <Inject services={[Edit, Selection, Toolbar, NotesEditor]} />
    </GanttComponent>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));