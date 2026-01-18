namespace Blog.Api.DTOs.Users
{
    public class UserProfileDto
    {
        public string Username { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public int PostCount { get; set; }
    }
}
