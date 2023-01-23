using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesMarketGroup
    {
      
        List<CodesMarketGroupEntity> GetMarketGroupListAll(CodesMarketGroupEntity SearchContext, ExceptionMessage message);
        CodesMarketGroupEntity GetMarketGroupDetail(CodesMarketGroupEntity SearchContext, ExceptionMessage message);
        void AddMarketGroupDetail(CodesMarketGroupEntity addedEntity, ExceptionMessage message);
        CodesMarketGroupEntity UpdateMarketGroupDetail(CodesMarketGroupEntity updatedEntity, ExceptionMessage message);
        void DeleteMarketGroupCode(CodesMarketGroupEntity deletedEntity, ExceptionMessage message);
        List<CodesMarketGroupEntity> GetMarketGroupAssign(CodesMarketGroupEntity entity, ExceptionMessage message);
        void UpdateMarketGroupAssign(List<CodesMarketGroupEntity> lstEntity, ExceptionMessage message);

    }
}
