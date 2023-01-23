using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesGLItem
    {
        List<CodesGLItemEntity> SearchCodesGLItem(CodesGLItemEntity SearchContext, ExceptionMessage message);
        List<CodesGLItemDetail> GetGLItemTreeDetail(CodesGLItemDetail SearchContext, ExceptionMessage message);
        List<CodesGLItemDetail> GetGLItemDetail(CodesGLItemDetail SearchContext, ExceptionMessage message);
        void AddCodesGLItem(CodesGLItemDetail entity, ExceptionMessage message);
        CodesGLItemDetail UpdateCodesGLItem(CodesGLItemDetail entity, ExceptionMessage message);
        List<CodesGLItemDetail> SearchGLItemAssign(CodesGLItemDetail SearchContext, ExceptionMessage message);
        List<CodesGLItemDetail> GetItemCodeGLActivitityDateList(CodesGLItemDetail entity, ExceptionMessage message);
        void UpdateItemCodeGLActivitityDateList(CodesGLItemDetail entity, ExceptionMessage message);
        void UpdateItemCodeGLMoveToList(CodesGLItemDetail entity, ExceptionMessage message);
        List<CodesGLItemDetail> SearchGLItemUnAssign(CodesGLItemDetail SearchContext, ExceptionMessage message);
        void DeleteCodesGLItemThroughEntity(CodesGLItemDetail deleteEntity, ExceptionMessage message);
        void UpdateItemCodeGLAssignUnAssignList(CodesGLItemDetail entity, ExceptionMessage message);
    }
}
