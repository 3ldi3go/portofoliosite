using System.Net;
using Xunit;
using backend;
using Microsoft.AspNetCore.Mvc.Testing;
using System.Net.Http.Json;
using Microsoft.AspNetCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace backend.Tests;

public class DeleteTests_projecten : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public DeleteTests_projecten(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task fout_bij_DELETE_zonder_aanmelding()
    {
        var client = _factory.CreateClient();

        var response = await client.DeleteAsync("/projecten/1");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task fout_bij_DELETE_met_verkeerde_rol()
    {
        var client = _factory.CreateClient();
        var scope = _factory.Services.CreateScope();

        var user = await TemporaryUser.CreateTemporaryUser(scope.ServiceProvider.GetRequiredService<UserManager<User>>());

        try
        {
            var loginDto = new LoginDTO
            {
                email = user.Email,
                password = "Test123!"
            };

            var loginResponse = await client.PostAsJsonAsync("/login", loginDto);

            var csrfResponse =
                await client.GetFromJsonAsync<CsrfResponse>(
                    "/security/csrf-token");

            var request = new HttpRequestMessage(
                HttpMethod.Delete,
                "/projecten/1");

            request.Headers.Add(
                "X-CSRF-TOKEN",
                csrfResponse!.Token);

            var response = await client.SendAsync(request);

            Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
        }
        finally
        {
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<User>>();
            await userManager.DeleteAsync(user);
        }
    }

    [Fact]
    public async Task DELETE_met_juiste_rol()
    {
        var client = _factory.CreateClient();
        var scope = _factory.Services.CreateScope();

        var db = scope.ServiceProvider.GetRequiredService<portofolioDB>();
        var project = new Projecten
        {
            title = "Test Project",
            description = "Test Beschrijving",
            image = "https://test.com/",
            link = "https://test.com/image.jpg",
            date = "2000-01-01"
        };
        db.Projecten.Add(project);
        await db.SaveChangesAsync();

        Assert.NotNull(project); //safety precaution

        var projectId = project?.id;

        var user = await TemporaryUser.CreateTemporaryAdmin(scope.ServiceProvider.GetRequiredService<UserManager<User>>(), "Admin");

        try
        {
            var loginDto = new LoginDTO
            {   
                email = user.Email,
                password = "Test123!"
            };

            var loginResponse = await client.PostAsJsonAsync("/login", loginDto);
            var csrfResponse =
            await client.GetFromJsonAsync<CsrfResponse>(
                "/security/csrf-token");

            var request = new HttpRequestMessage(
                HttpMethod.Delete,
                $"/projecten/{projectId}");

            request.Headers.Add(
                "X-CSRF-TOKEN",
                csrfResponse!.Token);

            var deleteResponse =
                await client.SendAsync(request);

            Assert.Equal(
                HttpStatusCode.OK,
                deleteResponse.StatusCode);

            var checkDeletedProject = await client.GetAsync($"/projecten/{projectId}");

            Assert.Equal(HttpStatusCode.NotFound, checkDeletedProject.StatusCode);
        }
        finally
        {   
            var cleanupscope = _factory.Services.CreateScope();
            var cleanupdb = cleanupscope.ServiceProvider.GetRequiredService<portofolioDB>();

            await cleanupdb.Projecten.AddAsync(new Projecten
            {
                title = project?.title,
                description = project?.description,
                image = project?.image,
                link = project?.link,
                date = project?.date
            });

            await cleanupdb.SaveChangesAsync();

            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<User>>();
            await userManager.DeleteAsync(user);
        }
    }
}