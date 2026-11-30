using System;

public IActionResult Index()
{
    ViewBag.DataSource = new[]
    {
        new { TaskID = 1, TaskName = "Project planning", StartDate = new DateTime(2024, 1, 1), Duration = 5, Progress = 40 },
        new { TaskID = 2, TaskName = "Requirements gathering", StartDate = new DateTime(2024, 1, 8), Duration = 4, Progress = 60 },
        new { TaskID = 3, TaskName = "Design", StartDate = new DateTime(2024, 1, 12), Duration = 6, Progress = 25 },
        new { TaskID = 4, TaskName = "Implementation", StartDate = new DateTime(2024, 1, 22), Duration = 8, Progress = 10 },
        new { TaskID = 5, TaskName = "Testing", StartDate = new DateTime(2024, 2, 1), Duration = 5, Progress = 0 }
    };

    return View();
}
