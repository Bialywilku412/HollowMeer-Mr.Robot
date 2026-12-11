using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Hollowmeer.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class QuestsController : ControllerBase
{
    private readonly IQuestService _questService;
    public QuestsController(IQuestService questService)
    {
        _questService = questService;
    }
    [HttpGet]
    public async Task<ActionResult<List<QuestDto>>> GetAll()
        => Ok(await _questService.GetAllAsync());
    
    [HttpGet("{id:int}")]
    public async Task<ActionResult<QuestDto>> GetById(int id)
    {
        var quest = await _questService.GetByIdAsync(id);
        return quest is null ? NotFound() : Ok(quest);
    }
    [HttpPost]
    public async Task<ActionResult<QuestDto>> Create(CreateQuestDto dto)
    {
        var created = await _questService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }
    [HttpPut("{id:int}")]
    public async Task<ActionResult<QuestDto>> Update(int id, CreateQuestDto dto)
    {
        var updated = await _questService.UpdateAsync(id, dto);
        return updated is null ? NotFound() : Ok(updated);
    }
    [HttpDelete("{id:int}")]
    public async Task<ActionResult<bool>> Delete(int id)
    {
        var deleted = await _questService.DeleteAsync(id);
        return deleted ? Ok(deleted) : NotFound();
    }
    [HttpPost("{id:int}/join")]
public async Task<ActionResult<QuestDto>> Join(int id)
    {
        var userId = GetCurrentUserId();

        if (userId == null)
            return Unauthorized();

        var quest = await _questService.JoinAsync(id, userId.Value);

        return quest == null ? NotFound() : Ok(quest);
    }

    [HttpDelete("{id:int}/leave")]
    public async Task<ActionResult<QuestDto>> Leave(int id)
    {
        var userId = GetCurrentUserId();

        if (userId == null)
            return Unauthorized();

        var quest = await _questService.LeaveAsync(id, userId.Value);

        return quest == null ? NotFound() : Ok(quest);
    }

    private int? GetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier)
            ?? User.FindFirstValue("sub");

        return int.TryParse(userId, out var id) ? id : null;
    }

}