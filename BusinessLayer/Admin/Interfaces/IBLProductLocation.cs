using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLProductLocation
    {
        List<ProductLocationEntity> GetProductLocation(ProductLocationEntity SearchContext, ExceptionMessage message);
        ProductLocationEntity GetProductLocationDetail(ProductLocationEntity SearchContext, ExceptionMessage message);
        void AddProductLocation(ProductLocationEntity entity, ExceptionMessage message);
        ProductLocationEntity UpdateProductLocation(ProductLocationEntity entity, ExceptionMessage message);
        void DeleteProductLocationThroughEntity(ProductLocationEntity deleteEntity, ExceptionMessage message);
    }
}
