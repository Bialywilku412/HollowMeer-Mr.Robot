using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Hollowmeer.Api.Migrations
{
    /// <inheritdoc />
    public partial class UpdateQuestRelationships : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Host",
                table: "Quests",
                newName: "Village");

            migrationBuilder.AddColumn<DateTime>(
                name: "DepartureDate",
                table: "Quests",
                type: "TEXT",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AddColumn<int>(
                name: "HostId",
                table: "Quests",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<bool>(
                name: "IsCancelled",
                table: "Quests",
                type: "INTEGER",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<int>(
                name: "PartySize",
                table: "Quests",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "Reward",
                table: "Quests",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "BeastQuest",
                columns: table => new
                {
                    BeastsId = table.Column<int>(type: "INTEGER", nullable: false),
                    QuestsId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BeastQuest", x => new { x.BeastsId, x.QuestsId });
                    table.ForeignKey(
                        name: "FK_BeastQuest_Beasts_BeastsId",
                        column: x => x.BeastsId,
                        principalTable: "Beasts",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_BeastQuest_Quests_QuestsId",
                        column: x => x.QuestsId,
                        principalTable: "Quests",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Quests_HostId",
                table: "Quests",
                column: "HostId");

            migrationBuilder.CreateIndex(
                name: "IX_BeastQuest_QuestsId",
                table: "BeastQuest",
                column: "QuestsId");

            migrationBuilder.AddForeignKey(
                name: "FK_Quests_Users_HostId",
                table: "Quests",
                column: "HostId",
                principalTable: "Users",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Quests_Users_HostId",
                table: "Quests");

            migrationBuilder.DropTable(
                name: "BeastQuest");

            migrationBuilder.DropIndex(
                name: "IX_Quests_HostId",
                table: "Quests");

            migrationBuilder.DropColumn(
                name: "DepartureDate",
                table: "Quests");

            migrationBuilder.DropColumn(
                name: "HostId",
                table: "Quests");

            migrationBuilder.DropColumn(
                name: "IsCancelled",
                table: "Quests");

            migrationBuilder.DropColumn(
                name: "PartySize",
                table: "Quests");

            migrationBuilder.DropColumn(
                name: "Reward",
                table: "Quests");

            migrationBuilder.RenameColumn(
                name: "Village",
                table: "Quests",
                newName: "Host");
        }
    }
}
