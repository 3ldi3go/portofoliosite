using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

public static class LoginEndpoint
{
    public static void MapLoginEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/login",
        async (
            LoginDTO dto,
            SignInManager<User> signInManager) =>
        {
            var result = await signInManager.PasswordSignInAsync(
                dto.email,
                dto.password,
                isPersistent: false,
                lockoutOnFailure: false);

            if (!result.Succeeded)
            {
                return Results.BadRequest("Invalid login attempt.");
            }

            return Results.Ok("User logged in successfully.");
        });

        app.MapGet("/me", (ClaimsPrincipal user) =>
        {
            if (user.Identity?.IsAuthenticated != true)
            {
                return Results.Ok(new { ingelogd = false });
            }

            return Results.Ok(new
        
            {
            ingelogd = true,
            email = user.Identity.Name,
            roles = user.FindAll(ClaimTypes.Role).Select(r => r.Value).ToArray()
            });
        });

        app.MapPost("/logout", async (SignInManager<User> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.Ok();
        });
    }
}