using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace MvcSamples.Controllers
{
    public class GanttController : Controller
    {
        public ActionResult Index()
        {
            ViewBag.DataSource = GetGanttData();
            return View();
        }

        private static List<GanttDataSource> GetGanttData()
        {
            return new List<GanttDataSource>
            {
                new GanttDataSource { TaskID = 1, TaskName = "Planning Phase", StartDate = new DateTime(2026, 1, 1), Duration = 7 },
                new GanttDataSource { TaskID = 2, TaskName = "Requirements Analysis", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 100, ParentID = 1 },
                new GanttDataSource { TaskID = 3, TaskName = "Business Review", StartDate = new DateTime(2026, 1, 1), Duration = 4, Progress = 90, ParentID = 1 },
                new GanttDataSource { TaskID = 4, TaskName = "UI Design", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 75, ParentID = 1 },
                new GanttDataSource { TaskID = 5, TaskName = "Feasibility Study", StartDate = new DateTime(2026, 1, 4), Duration = 3, Progress = 60, ParentID = 1 },
                new GanttDataSource { TaskID = 6, TaskName = "Project Approval", StartDate = new DateTime(2026, 1, 1), Duration = 2, Progress = 40, ParentID = 1 },
                new GanttDataSource { TaskID = 7, TaskName = "Execution Phase", StartDate = new DateTime(2026, 1, 5), Duration = 8 },
                new GanttDataSource { TaskID = 8, TaskName = "Backend Development", StartDate = new DateTime(2026, 1, 6), Duration = 5, Progress = 55, ParentID = 7 },
                new GanttDataSource { TaskID = 9, TaskName = "Frontend Development", StartDate = new DateTime(2026, 1, 5), Duration = 3, Progress = 50, ParentID = 7 },
                new GanttDataSource { TaskID = 10, TaskName = "API Integration", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 35, ParentID = 7 },
                new GanttDataSource { TaskID = 11, TaskName = "Unit Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 25, ParentID = 7 },
                new GanttDataSource { TaskID = 12, TaskName = "System Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 10, ParentID = 7 },
                new GanttDataSource { TaskID = 13, TaskName = "Deployment", StartDate = new DateTime(2026, 1, 10), Duration = 1, Progress = 0, ParentID = 7 }
            };
        }
    }

    public class GanttDataSource
    {
        public int TaskID { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public int Duration { get; set; }
        public int? Progress { get; set; }
        public int? ParentID { get; set; }
    }
}
