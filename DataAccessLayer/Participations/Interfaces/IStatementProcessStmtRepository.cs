using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IStatementProcessStmtRepository : IGenericSPRepository<StatementProcessStmtEntity, npc_sp_par_int_stmt_preprocess_Result> { }
    public interface IStatementProcessStmtAUDRepository : IGenericSPRepository<StatementProcessStmtEntity, npc_sp_par_upd_batreq_submit_Result> { }
    public interface IStatementProcessStmtProdRepository : IGenericSPRepository<StatementProcessStmtProductEntity, npc_sp_par_init_getstmt_prod_Result> { }
    public interface IStatementProcessStmtProdTypeRepository : IGenericSPRepository<StatementProcessStmtEntity, npc_sp_com_getproducttype_Result> { }
    public interface IStatementProcessStmtAUDProdRepository : IGenericSPRepository<StatementProcessStmtEntity, npc_sp_par_init_updstmt_prod_Result> { }
}