using System;
using System.Collections.Generic;
using System.Web.Mvc;

public ActionResult Index()
{
    ViewBag.dataSource = icsData();
    return View();
}

public static List<GanttDataSource> icsData()
{
    return new List<GanttDataSource>
    {
        new GanttDataSource { TaskID = 1, TaskName = "Project tracking", StartDate = new DateTime(2026, 4, 5), EndDate = new DateTime(2026, 4, 16) },
        new GanttDataSource { TaskID = 2, TaskName = "Requirement gathering", StartDate = new DateTime(2026, 4, 5), EndDate = new DateTime(2026, 4, 9), ParentID = 1 },
        new GanttDataSource { TaskID = 3, TaskName = "Project kickoff", StartDate = new DateTime(2026, 4, 8), Duration = 0, ParentID = 1, Milestone = true },
        new GanttDataSource { TaskID = 4, TaskName = "Design review", StartDate = new DateTime(2026, 4, 9), ParentID = 1 },
        new GanttDataSource { TaskID = 5, TaskName = "Code inspection", EndDate = new DateTime(2026, 4, 11), ParentID = 1 },
        new GanttDataSource { TaskID = 6, TaskName = "Development phase", Duration = 4, ParentID = 1 },
        new GanttDataSource { TaskID = 7, TaskName = "Unit testing", StartDate = new DateTime(2026, 4, 12), EndDate = new DateTime(2026, 4, 14), ParentID = 1 },
        new GanttDataSource { TaskID = 8, TaskName = "Release approval", StartDate = new DateTime(2026, 4, 15), Duration = 0, ParentID = 1, Milestone = true },
        new GanttDataSource { TaskID = 9, TaskName = "Documentation update", Duration = 2, ParentID = 1 }
    };
}

public class GanttDataSource
{
    public int TaskID { get; set; }
    public string TaskName { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int? ParentID { get; set; }
    public int? Duration { get; set; }
    public bool? Milestone { get; set; }
}
