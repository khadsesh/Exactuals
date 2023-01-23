using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLProductRelStakeholder
    {
        List<ProductRelStakeholderEntity> GetProductRelStakeholder(ProductRelStakeholderEntity SearchContext, ExceptionMessage message);
    }
}