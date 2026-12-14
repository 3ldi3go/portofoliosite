using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Antiforgery;
public static class ProjectenEndpoints
{
    public static void MapProjectenEndpoints(this IEndpointRouteBuilder app)
    {
        // GET all
        app.MapGet("/projecten", async (portofolioDB db) =>
            await db.Projecten.ToListAsync());

        // GET id
        app.MapGet("/projecten/{id}", async (int id, portofolioDB db) =>
            await db.Projecten.FindAsync(id) is Projecten project
                ? Results.Ok(project)
                : Results.NotFound());

        // POST
        app.MapPost("/projecten", async (HttpContext context, IAntiforgery antiforgery, ProjectenCreateDto dto, portofolioDB db) =>
        {
            await antiforgery.ValidateRequestAsync(context);
            var project = new Projecten
            {
                title = dto.title,
                description = dto.description,
                image = dto.image,
                link = dto.link,
                date = dto.date
            };

            db.Projecten.Add(project);
            await db.SaveChangesAsync();

            return Results.Created($"/projecten/{project.id}", project);
        }).RequireAuthorization("CanEdit");

        // PUT
        app.MapPut("/projecten/{id}", async (HttpContext context, IAntiforgery antiforgery, int id, ProjectenUpdateDto dto, portofolioDB db) =>
        {
            await antiforgery.ValidateRequestAsync(context);
            var project = await db.Projecten.FindAsync(id);

            if (project is null) return Results.NotFound();

            project.title = dto.title;
            project.description = dto.description;
            project.image = dto.image;
            project.link = dto.link;
            project.date = dto.date;

            await db.SaveChangesAsync();

            return Results.NoContent();
        }).RequireAuthorization("CanEdit");

        // DELETE
        app.MapDelete("/projecten/{id}", async (HttpContext context, IAntiforgery antiforgery, int id, portofolioDB db) =>
        {
            await antiforgery.ValidateRequestAsync(context);
            if (await db.Projecten.FindAsync(id) is Projecten project)
            {
                db.Projecten.Remove(project);
                await db.SaveChangesAsync();
                return Results.Ok(project); 
            }

            return Results.NotFound();
        }).RequireAuthorization("CanEdit");
    }
}
