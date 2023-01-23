using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLCodesMarketGroupMatrix
    {
        List<CodesMarketListEntity> GetMarketCodeList(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
        List<CodesMarketGroupEntity> GetMarketGroupList(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
        List<CodesMarketGroupMatrixEntity> GetMarketMatrixParticipant(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
        List<CodesMarketGroupMatrixEntity> GetMarketMatrixResidual(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
        void AddMarketGroupMatrix(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
        void DeleteMarketGroupMatrix(CodesMarketGroupMatrixEntity entity, ExceptionMessage message);
       



    }
}
