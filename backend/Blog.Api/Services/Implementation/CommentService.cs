using Blog.Api.DTOs.Comments;
using Blog.Api.Models;
using Blog.Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using Blog.Api.Data;

namespace Blog.Api.Services.Implementation
{
    public class CommentService : ICommentService
    {
        private readonly ApplicationDbContext _context;

        public CommentService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<CommentDto>> GetByPostIdAsync(Guid postId)
        {
            return await _context.Comments
                .Where(c => c.PostId == postId)
                .Include(c => c.Author)
                .OrderBy(c => c.CreatedAt)
                .Select(c => new CommentDto
                {
                    Id = c.Id,
                    Content = c.Content,
                    CreatedAt = c.CreatedAt,
                    AuthorUsername = c.Author.Username
                })
                .ToListAsync();
        }

        public async Task CreateAsync(Guid postId, CreateCommentDto dto, ClaimsPrincipal user)
        {
            var userId = Guid.Parse(user.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var comment = new Comment
            {
                PostId = postId,
                AuthorId = userId,
                Content = dto.Content
            };

            _context.Comments.Add(comment);
            await _context.SaveChangesAsync();
        }
    }
}
