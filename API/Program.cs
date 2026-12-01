using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using API.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("front", policy =>
    {
        policy
            .WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("front");

app.MapGet("/", () => "NATHAN RODRIGUES DE ALMEIDA");

//ENDPOINTS DE CHAMADO
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});


app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado? chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});


app.MapPatch("/api/chamado/alterar/{id}", ([FromRoute] int id, [FromBody] Chamado? chamadoExiste, [FromServices] AppDataContext ctx) =>
{
    chamadoExiste = ctx.Chamados.Find(id);

    if (chamadoExiste is null){ return Results.NotFound("CHAMADO NÃO EXISTE");}

    if (chamadoExiste.Status == "Aberto"){chamadoExiste.Status = "Em atendimento";}
    else if (chamadoExiste.Status == "Em atendimento"){ chamadoExiste.Status = "Resolvido";}

    ctx.SaveChanges();
    return Results.Ok(new{ Mensagem = "SUCESSO!", Chamado = chamadoExiste});
});


app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .ToList().FindAll(c => c.Status == "Aberto" || c.Status == "Em atendimento");

    return Results.Ok(chamados);
});

app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .ToList().FindAll(C => C.Status == "Resolvido");
    
    return Results.Ok(chamados);
});

app.Run();
