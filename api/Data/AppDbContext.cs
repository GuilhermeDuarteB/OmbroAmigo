using Microsoft.EntityFrameworkCore;

namespace OmbroAmigo.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    
}