var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/add", (double a, double b) => {
    double result = a + b;
    return Results.Ok(new { result });
});

app.Run();