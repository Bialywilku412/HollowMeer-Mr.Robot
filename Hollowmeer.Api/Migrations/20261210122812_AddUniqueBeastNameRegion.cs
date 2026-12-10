using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Hollowmeer.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddUniqueBeastNameRegion : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "ImageUrl",
                table: "Beasts",
                type: "TEXT",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "TEXT");

            migrationBuilder.CreateIndex(
                name: "IX_Beasts_Name_RegionId",
                table: "Beasts",
                columns: new[] { "Name", "RegionId" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Beasts_Name_RegionId",
                table: "Beasts");

            migrationBuilder.AlterColumn<string>(
                name: "ImageUrl",
                table: "Beasts",
                type: "TEXT",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "TEXT",
                oldNullable: true);
        }
    }
}
