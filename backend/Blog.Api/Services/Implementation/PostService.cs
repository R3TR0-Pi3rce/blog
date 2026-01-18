using Blog.Api.Data;
using Blog.Api.DTOs.Posts;
using Blog.Api.Models;
using Blog.Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;



namespace Blog.Api.Services.Implementation
{
    public class PostService : IPostService
    {
        private readonly ApplicationDbContext _context;

        public PostService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task CreateAsync(CreatePostDto dto, ClaimsPrincipal user)
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                throw new Exception("Invalid token");

            var post = new Post
            {
                Id = Guid.NewGuid(),
                Title = dto.Title,
                Content = dto.Content,
                AuthorId = Guid.Parse(userId),
                CreatedAt = DateTime.UtcNow
            };

            _context.Posts.Add(post);
            await _context.SaveChangesAsync();
        }

        public async Task<IEnumerable<PostDto>> GetAllAsync()
        {
            return await _context.Posts
            .Include(p => p.Author)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new PostDto
            {
                Id = p.Id,
                Title = p.Title,
                Content = p.Content,
                CreatedAt = p.CreatedAt,
                AuthorUsername = p.Author.Username
            })
            .ToListAsync();
        }
        
        public async Task<PostDto?> GetByIdAsync(Guid id)
        {
            var post = await _context.Posts
            .Include(p => p.Author)
            .FirstOrDefaultAsync(p => p.Id == id);

            if (post == null)
                return null;
            return new PostDto
            {
                Id = post.Id,
                Title = post.Title,
                Content = post.Content,
                CreatedAt = post.CreatedAt,
                AuthorUsername = post.Author.Username
            };
        }


        public async Task UpdateAsync(Guid postId, UpdatePostDto dto, ClaimsPrincipal user)
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                throw new Exception("Invalid token");

            var post = await _context.Posts.FindAsync(postId);
            if (post == null)
                throw new Exception("Post not found");

            if (post.AuthorId != Guid.Parse(userId))
                throw new UnauthorizedAccessException("You are not the author of this post");

            post.Title = dto.Title;
            post.Content = dto.Content;
            post.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Guid postId, ClaimsPrincipal user)
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                throw new Exception("Invalid token");

            var post = await _context.Posts.FindAsync(postId);
            if (post == null)
                throw new Exception("Post not found");

            if (post.AuthorId != Guid.Parse(userId))
                throw new UnauthorizedAccessException("You are not the author of this post");

            _context.Posts.Remove(post);
            await _context.SaveChangesAsync();
        }
    }
}
