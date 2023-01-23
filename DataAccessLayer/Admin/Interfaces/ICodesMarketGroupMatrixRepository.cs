using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
   
    public interface ICodesMarketMatrixParticipantRepository : IGenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_grpmatrix_Result> { }
    public interface ICodesMarketMatrixParticipantAUDRepository : IGenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_updmkt_grpmatrix_Result> { }
    public interface ICodesMarketMatrixResidualRepository : IGenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_getmkt_matrix_Result> { }
    public interface ICodesMarketMatrixResidualAUDRepository : IGenericSPRepository<CodesMarketGroupMatrixEntity, npc_sp_com_updmkt_matrix_Result> { }

}