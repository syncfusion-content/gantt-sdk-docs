using System;
using System.Collections.Generic;
using System.Web.Mvc;

public class SCurveController : Controller
{
    public ActionResult Index()
    {
        ViewBag.DataSource = GanttDataSource;
        return View();
    }

    private static readonly List<GanttDataSource> GanttDataSource = new List<GanttDataSource>
    {
        new GanttDataSource
        {
            TaskId = 1,
            TaskName = "Planning Phase",
            StartDate = new DateTime(2026, 1, 1),
            Duration = 7,
            SubTasks = new List<GanttDataSource>
            {
                new GanttDataSource { TaskId = 2, TaskName = "Requirements Analysis", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 100 },
                new GanttDataSource { TaskId = 3, TaskName = "Business Review", StartDate = new DateTime(2026, 1, 1), Duration = 4, Progress = 90 },
                new GanttDataSource { TaskId = 4, TaskName = "UI Design", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 75 },
                new GanttDataSource { TaskId = 5, TaskName = "Feasibility Study", StartDate = new DateTime(2026, 1, 4), Duration = 3, Progress = 60 },
                new GanttDataSource { TaskId = 6, TaskName = "Project Approval", StartDate = new DateTime(2026, 1, 1), Duration = 2, Progress = 40 }
            }
        },
        new GanttDataSource
        {
            TaskId = 7,
            TaskName = "Execution Phase",
            StartDate = new DateTime(2026, 1, 5),
            Duration = 8,
            SubTasks = new List<GanttDataSource>
            {
                new GanttDataSource { TaskId = 8, TaskName = "Backend Development", StartDate = new DateTime(2026, 1, 6), Duration = 5, Progress = 55 },
                new GanttDataSource { TaskId = 9, TaskName = "Frontend Development", StartDate = new DateTime(2026, 1, 5), Duration = 3, Progress = 50 },
                new GanttDataSource { TaskId = 10, TaskName = "API Integration", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 35 },
                new GanttDataSource { TaskId = 11, TaskName = "Unit Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 25 },
                new GanttDataSource { TaskId = 12, TaskName = "System Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 10 },
                new GanttDataSource { TaskId = 13, TaskName = "Deployment", StartDate = new DateTime(2026, 1, 10), Duration = 1, Progress = 0 }
            }
        }
    };
}

public class GanttDataSource
{
    public int TaskId { get; set; }
    public string TaskName { get; set; }
    public DateTime? StartDate { get; set; }
    public int? Duration { get; set; }
    public int? Progress { get; set; }
    public List<GanttDataSource> SubTasks { get; set; }
}
