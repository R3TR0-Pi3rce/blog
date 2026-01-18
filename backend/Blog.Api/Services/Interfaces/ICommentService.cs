using Blog.Api.DTOs.Comments;
using System.Security.Claims;

namespace Blog.Api.Services.Interfaces
{
    public interface ICommentService
    {
        Task<IEnumerable<CommentDto>> GetByPostIdAsync(Guid postId);
        Task CreateAsync(Guid postId, CreateCommentDto dto, ClaimsPrincipal user);
    }
}
