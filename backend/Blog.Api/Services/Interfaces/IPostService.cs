using Blog.Api.DTOs.Posts;
using System.Security.Claims;

namespace Blog.Api.Services.Interfaces
{
    public interface IPostService
    {
        Task CreateAsync(CreatePostDto dto, ClaimsPrincipal user);
        Task<IEnumerable<PostDto>> GetAllAsync();
        Task UpdateAsync(Guid postId, UpdatePostDto dto, ClaimsPrincipal user);
        Task DeleteAsync(Guid postId, ClaimsPrincipal user);
        Task<PostDto?> GetByIdAsync(Guid id);

    }
}
