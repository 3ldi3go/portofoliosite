using System.Net.Http.Json;
public class CsrfResponse
{
    public string Token { get; set; } = "";
}

public static class TestHelpers
{
    public static async Task<string> GetCsrfToken(HttpClient client)
    {
        var response =
            await client.GetFromJsonAsync<CsrfResponse>(
                "/security/csrf");

        return response!.Token;
    }
}