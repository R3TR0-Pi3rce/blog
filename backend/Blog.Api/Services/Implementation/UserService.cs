using Blog.Api.Data;
using Blog.Api.DTOs.Users;
using Blog.Api.DTOs.Posts;
using Blog.Api.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Blog.Api.Services.Implementation
{
    public class UserService : IUserService
    {
        private readonly ApplicationDbContext _db;

        public UserService(ApplicationDbContext db)
        {
            _db = db;
        }

        public async Task<UserProfileDto> GetProfileAsync(string username)
        {
            var user = await _db.Users
                .Include(u => u.Posts)
                .FirstOrDefaultAsync(u => u.Username == username);

            if (user == null)
                throw new Exception("User not found");

            return new UserProfileDto
            {
                Username = user.Username,
                CreatedAt = user.CreatedAt,
                PostCount = user.Posts.Count
            };
        }

        public async Task<IEnumerable<PostDto>> GetPostsByUserAsync(string username)
        {
            return await _db.Posts
                .Where(p => p.Author.Username == username)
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
    }
}
