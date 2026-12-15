using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.RazorPages;

public class IndexModel : PageModel
{
    public List<GanttDataSource> GanttDataSourceCollection { get; set; }

    public void OnGet()
    {
        GanttDataSourceCollection = new List<GanttDataSource>
        {
            new GanttDataSource
            {
                TaskId = 1,
                TaskName = "Product Release Program",
                StartDate = new DateTime(2026, 4, 2),
                Duration = 18,
                Expanded = true,
                SubTasks = new List<GanttDataSource>
                {
                    new GanttDataSource { TaskId = 2, TaskName = "Requirement Analysis", StartDate = new DateTime(2026, 4, 2), Duration = 3, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 3, TaskName = "UI Design", StartDate = new DateTime(2026, 4, 6), Duration = 3, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 4, TaskName = "Frontend Development", StartDate = new DateTime(2026, 4, 9), Duration = 5, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 5, TaskName = "Backend Development", StartDate = new DateTime(2026, 4, 9), Duration = 6, CalendarId = "night-shift" },
                    new GanttDataSource { TaskId = 6, TaskName = "Integration Testing", StartDate = new DateTime(2026, 4, 16), Duration = 4, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 7, TaskName = "User Acceptance Testing", StartDate = new DateTime(2026, 4, 21), Duration = 3, CalendarId = "day-shift" }
                }
            },
            new GanttDataSource
            {
                TaskId = 8,
                TaskName = "Infrastructure Operations",
                StartDate = new DateTime(2026, 4, 3),
                Duration = 17,
                Expanded = true,
                SubTasks = new List<GanttDataSource>
                {
                    new GanttDataSource { TaskId = 9, TaskName = "Environment Setup", StartDate = new DateTime(2026, 4, 3), Duration = 2, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 10, TaskName = "Database Migration", StartDate = new DateTime(2026, 4, 7), Duration = 3, CalendarId = "night-shift" },
                    new GanttDataSource { TaskId = 11, TaskName = "Server Maintenance", StartDate = new DateTime(2026, 4, 10), Duration = 4, CalendarId = "night-shift" },
                    new GanttDataSource { TaskId = 12, TaskName = "Performance Validation", StartDate = new DateTime(2026, 4, 16), Duration = 3, CalendarId = "day-shift" },
                    new GanttDataSource { TaskId = 13, TaskName = "Production Monitoring", StartDate = new DateTime(2026, 4, 22), Duration = 4, CalendarId = "night-shift" }
                }
            }
        };
    }

    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public int? Duration { get; set; }
        public bool? Expanded { get; set; }
        public string CalendarId { get; set; }
        public List<GanttDataSource> SubTasks { get; set; }
    }
}
