using Blog.Api.DTOs.Posts;
using Blog.Api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Blog.Api.Controllers
{
    [ApiController]
    [Route("api/posts")]
    public class PostsController : ControllerBase
    {
        private readonly IPostService _postService;

        public PostsController(IPostService postService)
        {
            _postService = postService;
        }

        // 🔒 Create post (auth required)
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create(CreatePostDto dto)
        {
            await _postService.CreateAsync(dto, User);
            return Ok(new { message = "Post created successfully" });
        }

        // 🌍 Get all posts (public)
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var posts = await _postService.GetAllAsync();
            return Ok(posts);
        }

        // 📖 Get single post by ID (public) ✅ FIX
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var post = await _postService.GetByIdAsync(id);

            if (post == null)
                return NotFound();

            return Ok(post);
        }

        // ✏️ Update post (author only)
        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, UpdatePostDto dto)
        {
            await _postService.UpdateAsync(id, dto, User);
            return Ok(new { message = "Post updated successfully" });
        }

        // 🗑️ Delete post (author only)
        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _postService.DeleteAsync(id, User);
            return Ok(new { message = "Post deleted successfully" });
        }
    }
}
