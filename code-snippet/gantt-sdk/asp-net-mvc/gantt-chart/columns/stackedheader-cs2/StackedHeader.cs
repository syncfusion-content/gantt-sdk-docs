using System;
using System.Collections.Generic;
using System.Web.Mvc;

namespace MvcSamples.Controllers
{
    public class GanttController : Controller
    {
        public ActionResult Index()
        {
            ViewBag.DataSource = new List<GanttDataSource>
            {
                new GanttDataSource { TaskId = 1, TaskName = "Project planning", StartDate = new DateTime(2024, 1, 1), Duration = 5, Progress = 40, Effort = 32, Budget = 12000 },
                new GanttDataSource { TaskId = 2, TaskName = "Requirements gathering", StartDate = new DateTime(2024, 1, 8), Duration = 4, Progress = 60, Effort = 24, Budget = 8500 },
                new GanttDataSource { TaskId = 3, TaskName = "Design", StartDate = new DateTime(2024, 1, 12), Duration = 6, Progress = 25, Effort = 40, Budget = 14500 },
                new GanttDataSource { TaskId = 4, TaskName = "Implementation", StartDate = new DateTime(2024, 1, 22), Duration = 8, Progress = 10, Effort = 64, Budget = 26000 },
                new GanttDataSource { TaskId = 5, TaskName = "Testing", StartDate = new DateTime(2024, 2, 1), Duration = 5, Progress = 0, Effort = 36, Budget = 11000 }
            };
            return View();
        }
    }

    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public int Duration { get; set; }
        public int Progress { get; set; }
        public int Effort { get; set; }
        public decimal Budget { get; set; }
    }
}
