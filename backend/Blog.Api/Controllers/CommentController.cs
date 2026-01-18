using Blog.Api.DTOs.Comments;
using Blog.Api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Blog.Api.Controllers
{
    [ApiController]
    [Route("api/posts/{postId}/comments")]
    public class CommentsController : ControllerBase
    {
        private readonly ICommentService _commentService;

        public CommentsController(ICommentService commentService)
        {
            _commentService = commentService;
        }

        // 🌍 Get comments for a post
        [HttpGet]
        public async Task<IActionResult> Get(Guid postId)
        {
            var comments = await _commentService.GetByPostIdAsync(postId);
            return Ok(comments);
        }

        // ✍️ Add comment (auth required)
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create(Guid postId, CreateCommentDto dto)
        {
            await _commentService.CreateAsync(postId, dto, User);
            return Ok(new { message = "Comment added" });
        }
    }
}
