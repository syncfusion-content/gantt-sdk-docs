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
                new GanttTask { TaskID = 1, TaskName = "Define the product and its usage", StartDate = new DateTime(2026, 4, 5), Duration = 4, Progress = 50 },
                new GanttTask
                {
                    TaskID = 2,
                    TaskName = "Prepare project plan",
                    StartDate = new DateTime(2026, 4, 5),
                    Duration = 6,
                    Progress = 50,
                    ParentID = 1,
                    Segments = new List<GanttSegment>
                    {
                        new GanttSegment { StartDate = new DateTime(2026, 4, 7), Duration = 4 },
                        new GanttSegment { StartDate = new DateTime(2026, 4, 9), Duration = 2 }
                    }
                },
                new GanttTask { TaskID = 3, TaskName = "Finalize project plan", StartDate = new DateTime(2026, 4, 7), Duration = 7, Progress = 50, ParentID = 1 },
                new GanttTask { TaskID = 4, TaskName = "Allocate resources", StartDate = new DateTime(2026, 4, 9), Duration = 10, Progress = 70 },
                new GanttTask
                {
                    TaskID = 5,
                    TaskName = "Design the product",
                    StartDate = new DateTime(2026, 4, 6),
                    Duration = 7,
                    Progress = 70,
                    ParentID = 4,
                    Segments = new List<GanttSegment>
                    {
                        new GanttSegment { StartDate = new DateTime(2026, 4, 5), Duration = 2 },
                        new GanttSegment { StartDate = new DateTime(2026, 4, 7), Duration = 2 },
                        new GanttSegment { StartDate = new DateTime(2026, 4, 11), Duration = 2 }
                    }
                },
                new GanttTask { TaskID = 6, TaskName = "Develop the product", StartDate = new DateTime(2026, 4, 7), Duration = 7, Progress = 50, ParentID = 4 },
                new GanttTask { TaskID = 7, TaskName = "Test the product", StartDate = new DateTime(2026, 4, 15), Duration = 0, Progress = 50, ParentID = 4 }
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
        public List<GanttSegment> Segments { get; set; }
    }

    public class GanttSegment
    {
        public DateTime StartDate { get; set; }
        public int Duration { get; set; }
    }
}
