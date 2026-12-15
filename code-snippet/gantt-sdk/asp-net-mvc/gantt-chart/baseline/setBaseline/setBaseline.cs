using System;
using System.Collections.Generic;
using System.Web.Mvc;

public ActionResult Index()
{
    ViewBag.dataSource = baselineData();
    return View();
}

public static List<GanttDataSource> baselineData()
{
    return new List<GanttDataSource>
    {
        new GanttDataSource { TaskID = 1, TaskName = "Project initiation", StartDate = new DateTime(2026, 4, 1), Duration = 10, Progress = 70 },
        new GanttDataSource { TaskID = 2, TaskName = "Requirements", StartDate = new DateTime(2026, 4, 1), Duration = 3, Progress = 100, ParentID = 1, BaselineStartDate = new DateTime(2026, 4, 2), BaselineEndDate = new DateTime(2026, 4, 3), BaselineDuration = 3, BaselineStartDate1 = new DateTime(2026, 4, 1), BaselineEndDate1 = new DateTime(2026, 4, 4), BaselineDuration1 = 3, BaselineStartDate2 = new DateTime(2026, 4, 2), BaselineEndDate2 = new DateTime(2026, 4, 5), BaselineDuration2 = 3 },
        new GanttDataSource { TaskID = 3, TaskName = "Design", StartDate = new DateTime(2026, 4, 4), Duration = 4, Progress = 80, ParentID = 1, BaselineStartDate = new DateTime(2026, 4, 3), BaselineEndDate = new DateTime(2026, 4, 8), BaselineDuration = 5, BaselineStartDate1 = new DateTime(2026, 4, 4), BaselineEndDate1 = new DateTime(2026, 4, 8), BaselineDuration1 = 4, BaselineStartDate2 = new DateTime(2026, 4, 5), BaselineEndDate2 = new DateTime(2026, 4, 9), BaselineDuration2 = 4 },
        new GanttDataSource { TaskID = 4, TaskName = "Design review", StartDate = new DateTime(2026, 4, 8), Duration = 0, Progress = 100, ParentID = 1, BaselineStartDate = new DateTime(2026, 4, 7), BaselineEndDate = new DateTime(2026, 4, 7), BaselineDuration = 0, BaselineStartDate1 = new DateTime(2026, 4, 8), BaselineEndDate1 = new DateTime(2026, 4, 8), BaselineDuration1 = 0, BaselineStartDate2 = new DateTime(2026, 4, 9), BaselineEndDate2 = new DateTime(2026, 4, 9), BaselineDuration2 = 0 },
        new GanttDataSource { TaskID = 5, TaskName = "Architecture", StartDate = new DateTime(2026, 4, 9), Duration = 3, Progress = 30, ParentID = 1, BaselineStartDate = new DateTime(2026, 4, 8), BaselineEndDate = new DateTime(2026, 4, 12), BaselineDuration = 4, BaselineStartDate1 = new DateTime(2026, 4, 9), BaselineEndDate1 = new DateTime(2026, 4, 12), BaselineDuration1 = 3, BaselineStartDate2 = new DateTime(2026, 4, 10), BaselineEndDate2 = new DateTime(2026, 4, 13), BaselineDuration2 = 3 },
        new GanttDataSource { TaskID = 6, TaskName = "Project delivery", StartDate = new DateTime(2026, 4, 3), Duration = 12, Progress = 35 },
        new GanttDataSource { TaskID = 7, TaskName = "Implementation", StartDate = new DateTime(2026, 4, 3), Duration = 5, Progress = 60, ParentID = 6, BaselineStartDate = new DateTime(2026, 4, 2), BaselineEndDate = new DateTime(2026, 4, 8), BaselineDuration = 6, BaselineStartDate1 = new DateTime(2026, 4, 3), BaselineEndDate1 = new DateTime(2026, 4, 8), BaselineDuration1 = 5, BaselineStartDate2 = new DateTime(2026, 4, 4), BaselineEndDate2 = new DateTime(2026, 4, 9), BaselineDuration2 = 5 },
        new GanttDataSource { TaskID = 8, TaskName = "System testing", StartDate = new DateTime(2026, 4, 8), Duration = 4, Progress = 20, ParentID = 6, BaselineStartDate = new DateTime(2026, 4, 7), BaselineEndDate = new DateTime(2026, 4, 12), BaselineDuration = 5, BaselineStartDate1 = new DateTime(2026, 4, 8), BaselineEndDate1 = new DateTime(2026, 4, 12), BaselineDuration1 = 4, BaselineStartDate2 = new DateTime(2026, 4, 9), BaselineEndDate2 = new DateTime(2026, 4, 13), BaselineDuration2 = 4 },
        new GanttDataSource { TaskID = 9, TaskName = "User acceptance", StartDate = new DateTime(2026, 4, 12), Duration = 0, Progress = 0, ParentID = 6, BaselineStartDate = new DateTime(2026, 4, 11), BaselineEndDate = new DateTime(2026, 4, 11), BaselineDuration = 0, BaselineStartDate1 = new DateTime(2026, 4, 12), BaselineEndDate1 = new DateTime(2026, 4, 12), BaselineDuration1 = 0, BaselineStartDate2 = new DateTime(2026, 4, 13), BaselineEndDate2 = new DateTime(2026, 4, 13), BaselineDuration2 = 0 },
        new GanttDataSource { TaskID = 10, TaskName = "Deployment", StartDate = new DateTime(2026, 4, 13), Duration = 3, Progress = 0, ParentID = 6, BaselineStartDate = new DateTime(2026, 4, 12), BaselineEndDate = new DateTime(2026, 4, 16), BaselineDuration = 4, BaselineStartDate1 = new DateTime(2026, 4, 13), BaselineEndDate1 = new DateTime(2026, 4, 16), BaselineDuration1 = 3, BaselineStartDate2 = new DateTime(2026, 4, 14), BaselineEndDate2 = new DateTime(2026, 4, 17), BaselineDuration2 = 3 }
    };
}

public class GanttDataSource
{
    public int TaskID { get; set; }
    public string TaskName { get; set; }
    public DateTime StartDate { get; set; }
    public int? Duration { get; set; }
    public int? Progress { get; set; }
    public int? ParentID { get; set; }
    public DateTime? BaselineStartDate { get; set; }
    public DateTime? BaselineEndDate { get; set; }
    public int? BaselineDuration { get; set; }
    public DateTime? BaselineStartDate1 { get; set; }
    public DateTime? BaselineEndDate1 { get; set; }
    public int? BaselineDuration1 { get; set; }
    public DateTime? BaselineStartDate2 { get; set; }
    public DateTime? BaselineEndDate2 { get; set; }
    public int? BaselineDuration2 { get; set; }
    public DateTime? BaselineStartDate3 { get; set; }
    public DateTime? BaselineEndDate3 { get; set; }
    public int? BaselineDuration3 { get; set; }
    public DateTime? BaselineStartDate4 { get; set; }
    public DateTime? BaselineEndDate4 { get; set; }
    public int? BaselineDuration4 { get; set; }
    public DateTime? BaselineStartDate5 { get; set; }
    public DateTime? BaselineEndDate5 { get; set; }
    public int? BaselineDuration5 { get; set; }
}
