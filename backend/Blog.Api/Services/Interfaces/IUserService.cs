using Blog.Api.DTOs.Users;
using Blog.Api.DTOs.Posts;

namespace Blog.Api.Services.Interfaces
{
    public interface IUserService
    {
        Task<UserProfileDto> GetProfileAsync(string username);
        Task<IEnumerable<PostDto>> GetPostsByUserAsync(string username);
    }
}
