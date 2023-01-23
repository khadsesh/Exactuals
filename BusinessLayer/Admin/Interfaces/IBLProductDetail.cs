using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLProductDetail
    {
        List<ProductGridModel> SearchProductDetail(ProductDetailEntity SearchContext, ExceptionMessage message);
        List<ProductDetailEntity> GetProductDetail(ProductDetailEntity SearchContext, ExceptionMessage message);
        ProductDetailEntity UpdateProductDetail(ProductDetailEntity entity, ExceptionMessage message);
        List<ProductDetailEntity> GetProductDetailRes(ProductDetailEntity SearchContext, ExceptionMessage message);
    }
}
