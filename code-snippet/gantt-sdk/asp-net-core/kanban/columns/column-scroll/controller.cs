using Microsoft.AspNetCore.Mvc;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.data = KanbanDataModel.Create();
        return View();
    }
}
