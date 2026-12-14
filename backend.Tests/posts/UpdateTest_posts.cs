using System.Net;
using Xunit;
using backend;
using Microsoft.AspNetCore.Mvc.Testing;
using System.Net.Http.Json;
using Microsoft.AspNetCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace backend.Tests;

public class UpdateTest_posts : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;

    public UpdateTest_posts(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task fout_bij_PUT_zonder_aanmelding()
    {
        var client = _factory.CreateClient();

        var response = await client.PutAsJsonAsync("/posts/1",
        new PostUpdateDto
        {
            title = "Test Post",
            description = "Test Beschrijving",
            date = "2000-01-01"
        });

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
public async Task fout_bij_PUT_met_verkeerde_rol()
{
    var client = _factory.CreateClient();
    var scope = _factory.Services.CreateScope();

    var user = await TemporaryUser.CreateTemporaryUser(
        scope.ServiceProvider.GetRequiredService<UserManager<User>>());

    try
    {
        var loginDto = new LoginDTO
        {
            email = user.Email,
            password = "Test123!"
        };

        await client.PostAsJsonAsync("/login", loginDto);

        var csrfResponse =
            await client.GetFromJsonAsync<CsrfResponse>(
                "/security/csrf-token");

        var request = new HttpRequestMessage(
            HttpMethod.Put,
            "/posts/1");

        request.Headers.Add(
            "X-CSRF-TOKEN",
            csrfResponse!.Token);

        request.Content = JsonContent.Create(
            new PostUpdateDto
            {
                title = "Test Post Updated",
                description = "Test Beschrijving Updated",
                date = "2000-01-02"
            });

        var response = await client.SendAsync(request);

        Assert.Equal(
            HttpStatusCode.Forbidden,
            response.StatusCode);
    }
    finally
    {
        var userManager =
            scope.ServiceProvider.GetRequiredService<UserManager<User>>();

        await userManager.DeleteAsync(user);
    }
}

 [Fact]
public async Task PUT_met_juiste_rol()
{
    var client = _factory.CreateClient();
    var scope = _factory.Services.CreateScope();

    var db = scope.ServiceProvider.GetRequiredService<portofolioDB>();

    var post = new Posts
    {
        title = "Test Post",
        description = "Test",
        date = "2026-01-01"
    };

    await db.Posts.AddAsync(post);
    await db.SaveChangesAsync();

    var postId = post.id;

    var originalTitle = post.title;
    var originalDescription = post.description;
    var originalDate = post.date;

    var user = await TemporaryUser.CreateTemporaryAdmin(
        scope.ServiceProvider.GetRequiredService<UserManager<User>>(),
        "Admin");

    try
    {
        var loginDto = new LoginDTO
        {
            email = user.Email,
            password = "Test123!"
        };

        await client.PostAsJsonAsync("/login", loginDto);

        var csrfResponse =
            await client.GetFromJsonAsync<CsrfResponse>(
                "/security/csrf-token");

        var request = new HttpRequestMessage(
            HttpMethod.Put,
            $"/posts/{postId}");

        request.Headers.Add(
            "X-CSRF-TOKEN",
            csrfResponse!.Token);

        request.Content = JsonContent.Create(
            new PostUpdateDto
            {
                title = "Test Post Updated",
                description = "Test Beschrijving Updated",
                date = "2000-01-02"
            });

        var response = await client.SendAsync(request);

        Assert.Equal(
            HttpStatusCode.NoContent,
            response.StatusCode);
    }
    finally
    {
        using var cleanupScope = _factory.Services.CreateScope();

        var cleanupDb =
            cleanupScope.ServiceProvider.GetRequiredService<portofolioDB>();

        var tPost =
            cleanupDb.Posts.FirstOrDefault(p => p.id == postId);

        if (tPost != null)
        {
            tPost.title = originalTitle;
            tPost.description = originalDescription;
            tPost.date = originalDate;

            await cleanupDb.SaveChangesAsync();
        }

        var userManager =
            scope.ServiceProvider.GetRequiredService<UserManager<User>>();

        await userManager.DeleteAsync(user);
    }
}
}