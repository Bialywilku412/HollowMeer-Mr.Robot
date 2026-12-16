using System.Security.Claims;
using Hollowmeer.Api.Dtos;
using Hollowmeer.Api.Exceptions;
using Hollowmeer.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Hollowmeer.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/loans")]
public class LoansController : ControllerBase
{
    private readonly ILoanService _loans;

    public LoansController(ILoanService loans)
    {
        _loans = loans;
    }

    [HttpGet]
    [Authorize(Roles = "quartermaster")]
    public async Task<ActionResult<List<LoanDto>>> GetAll([FromQuery] string? search = null)
        => Ok(await _loans.GetAllAsync(search));

    [HttpPost]
    public async Task<ActionResult<LoanDto>> Create(CreateLoanDto dto)
    {
        var created = await _loans.CreateAsync(CurrentUserId(), dto);
        return Created($"/api/loans/{created.Id}", created);
    }

    [HttpPost("{id:int}/return")]
    public async Task<ActionResult<LoanDto>> Return(int id, ReturnLoanDto dto)
        => Ok(await _loans.ReturnAsync(id, CurrentUserId(), User.IsInRole("quartermaster"), dto));

    [HttpGet("mine")]
    public async Task<ActionResult<List<LoanDto>>> GetMine()
        => Ok(await _loans.GetMineAsync(CurrentUserId()));

    [HttpGet("late")]
    [Authorize(Roles = "quartermaster")]
    public async Task<ActionResult<List<LoanDto>>> GetLate()
        => Ok(await _loans.GetLateAsync());

    [HttpGet("~/api/weapons/{weaponId:int}/loans")]
    public async Task<ActionResult<List<LoanDto>>> GetByWeapon(int weaponId)
        => Ok(await _loans.GetByWeaponAsync(weaponId));

    private int CurrentUserId()
    {
        var value = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirstValue("sub");
        return int.TryParse(value, out var id)
            ? id
            : throw new UnauthorizedException("No valid user in token.");
    }
}