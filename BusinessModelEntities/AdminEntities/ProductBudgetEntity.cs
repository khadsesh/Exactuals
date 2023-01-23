using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class ProductBudgetEntity : BaseEntity
    {
        public decimal? DefaultOverallBudgetAmount { get; set; }
        public decimal? AboveLineBudgetAmount { get; set; }
        public decimal? BelowLineBudgetAmount { get; set; }
        public int ProductId { get; set; }
    }
}
