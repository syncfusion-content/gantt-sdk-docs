using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace CoreSamples.Pages
{
    public class IndexModel : PageModel
    {
        public List<GanttTask> GanttData { get; set; }

        public void OnGet()
        {
            GanttData = new List<GanttTask>
            {
                new GanttTask { TaskID = 1, TaskName = "Project planning", StartDate = new DateTime(2026, 4, 5), Duration = 10, Progress = 70 },
                new GanttTask { TaskID = 2, TaskName = "Requirement gathering", StartDate = new DateTime(2026, 4, 12), Duration = 4, Progress = 100, ParentID = 1 },
                new GanttTask { TaskID = 3, TaskName = "Requirements sign-off", StartDate = new DateTime(2026, 4, 7), Duration = 0, Progress = 100, ParentID = 1 },
                new GanttTask { TaskID = 4, TaskName = "System design", StartDate = new DateTime(2026, 4, 9), Duration = 3, Progress = 75, ParentID = 1 },
                new GanttTask { TaskID = 5, TaskName = "Design review", StartDate = new DateTime(2026, 4, 11), Duration = 0, Progress = 100, ParentID = 1 },
                new GanttTask { TaskID = 6, TaskName = "Application delivery", StartDate = new DateTime(2026, 4, 12), Duration = 7, Progress = 58 },
                new GanttTask { TaskID = 7, TaskName = "Development", StartDate = new DateTime(2026, 4, 12), Duration = 3, Progress = 75, ParentID = 6 },
                new GanttTask { TaskID = 8, TaskName = "Quality assurance testing", StartDate = new DateTime(2026, 4, 15), Duration = 2, Progress = 0, ParentID = 6 },
                new GanttTask { TaskID = 9, TaskName = "Issue resolution", StartDate = new DateTime(2026, 4, 10), Duration = 4, Progress = 100, ParentID = 6 },
                new GanttTask { TaskID = 10, TaskName = "Production release", StartDate = new DateTime(2026, 4, 13), Duration = 0, Progress = 90, ParentID = 6 }
            };
        }
    }

    public class GanttTask
    {
        public int TaskID { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public int Duration { get; set; }
        public int Progress { get; set; }
        public int? ParentID { get; set; }
    }
}
