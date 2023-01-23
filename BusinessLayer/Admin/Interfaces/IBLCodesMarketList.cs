using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesMarketList
    {
        List<CodesMarketListEntity> GetMarketCodeList(CodesMarketListEntity entity, ExceptionMessage message);
        CodesMarketListEntity GetMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message);
        void AddMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message);
        CodesMarketListEntity UpdateMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message);
        void DeleteMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message);


    }
}
