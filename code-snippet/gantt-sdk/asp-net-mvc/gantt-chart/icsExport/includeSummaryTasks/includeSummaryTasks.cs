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
        new GanttDataSource { TaskID = 2, TaskName = "Requirements", StartDate = new DateTime(2026, 4, 5), Duration = 3, ParentID = 1 },
        new GanttDataSource { TaskID = 3, TaskName = "Planning approval", StartDate = new DateTime(2026, 4, 8), Duration = 0, IsMilestone = true, ParentID = 1 },
        new GanttDataSource { TaskID = 4, TaskName = "Product development" },
        new GanttDataSource { TaskID = 5, TaskName = "Engineering", ParentID = 4 },
        new GanttDataSource { TaskID = 6, TaskName = "Design", StartDate = new DateTime(2026, 4, 9), Duration = 3, ParentID = 5 },
        new GanttDataSource { TaskID = 7, TaskName = "Implementation", StartDate = new DateTime(2026, 4, 12), Duration = 5, ParentID = 5 },
        new GanttDataSource { TaskID = 8, TaskName = "Design approval", StartDate = new DateTime(2026, 4, 15), Duration = 0, IsMilestone = true, ParentID = 5 }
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
