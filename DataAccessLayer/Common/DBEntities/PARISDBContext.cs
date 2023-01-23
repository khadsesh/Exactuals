namespace DataAccessLayer.Common.DBEntities
{
    using System.Data.Entity;

    public partial class PARISDBContext : DbContext
    {
        public PARISDBContext()  : base("name=PPCAdminEntities")
        {
        }

        protected override void OnModelCreating(DbModelBuilder modelBuilder)
        {

        }
        public DbSet<tc_user_preference> tc_user_preferences { get; set; }
    }
}