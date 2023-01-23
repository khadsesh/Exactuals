using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLProductBudget
    {
        List<ProductBudgetEntity> GetProductBudgetDetail(ProductBudgetEntity SearchContext, ExceptionMessage message);
        ProductBudgetEntity UpdateProductBudget(ProductBudgetEntity entity, ExceptionMessage message);
    }
}
