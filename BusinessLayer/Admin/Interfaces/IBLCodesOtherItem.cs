using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesOtherItem
    {
        List<CodesOtherItemEntity> GetOtherItemCodeList(CodesOtherItemEntity SearchContext,ExceptionMessage message);
        CodesOtherItemEntity GetOtherItemCodeDetails(CodesOtherItemEntity SearchContext, ExceptionMessage message);
        CodesOtherItemEntity UpdateOtherDetail(CodesOtherItemEntity updateEntity, ExceptionMessage message);
        void NewOtherItemDetail(CodesOtherItemEntity updateEntity, ExceptionMessage message);
        void DeleteOtherItemCode(CodesOtherItemEntity deletedEntity, ExceptionMessage message);

        CodesOtherItemEntity UpdateExpressionDetail(CodesOtherItemEntity updateEntity, ExceptionMessage message);
        void NewExpressionDetail(CodesOtherItemEntity updateEntity, ExceptionMessage message);
        void DeleteExpressionDetail(CodesOtherItemEntity updateEntity, ExceptionMessage message); 
        List<CodesOtherItemEntity> ExpressionDetail(CodesOtherItemEntity SearchContext, ExceptionMessage message);
        CodesOtherItemEntity GetExpressionIdDetails(CodesOtherItemEntity SearchContext, ExceptionMessage message); 
    }
}
