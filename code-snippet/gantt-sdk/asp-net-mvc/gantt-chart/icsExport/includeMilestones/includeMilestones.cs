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
        new GanttDataSource { TaskID = 1, TaskName = "Project planning" },
        new GanttDataSource { TaskID = 2, TaskName = "Implementation", StartDate = new DateTime(2026, 4, 5), Duration = 4, ParentID = 1 },
        new GanttDataSource { TaskID = 3, TaskName = "Design review", StartDate = new DateTime(2026, 4, 9), Duration = 0, IsMilestone = true, ParentID = 1 },
        new GanttDataSource { TaskID = 4, TaskName = "Planning approval", StartDate = new DateTime(2026, 4, 10), Duration = 0, IsMilestone = true, ParentID = 1 },
        new GanttDataSource { TaskID = 5, TaskName = "Project delivery" },
        new GanttDataSource { TaskID = 6, TaskName = "System testing", StartDate = new DateTime(2026, 4, 9), Duration = 3, IsMilestone = true, ParentID = 5 },
        new GanttDataSource { TaskID = 7, TaskName = "Testing complete", StartDate = new DateTime(2026, 4, 11), Duration = 3, ParentID = 5 },
        new GanttDataSource { TaskID = 8, TaskName = "Release approval", StartDate = new DateTime(2026, 4, 14), Duration = 0, IsMilestone = true, ParentID = 5 }
    };
}

public class GanttDataSource
{
    public int TaskID { get; set; }
    public string TaskName { get; set; }
    public DateTime? StartDate { get; set; }
    public int? Duration { get; set; }
    public int? ParentID { get; set; }
    public bool? IsMilestone { get; set; }
}
