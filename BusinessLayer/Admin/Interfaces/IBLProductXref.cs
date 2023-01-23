using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLProductXref
    {
        List<ProductXrefEntity> SearchProductXref(ProductXrefEntity SearchContext, ExceptionMessage message);      
        ProductXrefEntity UpdateProductXref(ProductXrefEntity entity, ExceptionMessage message);
    }
}
