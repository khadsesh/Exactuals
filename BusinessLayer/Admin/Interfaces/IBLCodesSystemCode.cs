using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesSystemCode
    {
        List<CodesSystemCodeEntity> GetMarketCodeTypeAll(CodesSystemCodeEntity searchContext, ExceptionMessage exceptionMessage);
        CodesSystemCodeEntity GetMarketSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage exceptionMessage);
        CodesSystemCodeEntity UpdateSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage exceptionMessage);  
        List<CodesSystemCodeEntity> GetMarketSystemCode(CodesSystemCodeEntity searchContext, ExceptionMessage exceptionMessage);
        void AddSystemCodeDetail(CodesSystemCodeEntity searchContext, ExceptionMessage exceptionMessage);
        void DeleteSystemcodeDetail(object ID, ExceptionMessage exceptionMessage);

    }
}
