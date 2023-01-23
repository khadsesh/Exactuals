using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IStmtConversionRepository : IGenericSPRepository<StmtConversionEntity, npc_sp_par_getstmt_convlist_Result> { }
    public interface IStmtConversionDetailRepository : IGenericSPRepository<StmtConversionEntity, npc_sp_par_getstmt_convdetail_Result> { }
    public interface IStmtConversionAUDRepository : IGenericSPRepository<StmtConversionEntity, npc_sp_par_updstmt_convdetail_Result> { }
    public interface IStmtConversionDateDetailRepository : IGenericSPRepository<StmtConversionDateEntity, npc_sp_par_getstmt_convdatedetail_Result> { }
    public interface IStmtConversionDateAUDRepository : IGenericSPRepository<StmtConversionDateEntity, npc_sp_par_updstmt_convdatedetail_Result> { }
    public interface IStmtConversionNPBEDetailRepository : IGenericSPRepository<StmtConversionNPBEEntity, npc_sp_par_getstmt_convNPBEdetail_Result> { }
    public interface IStmtConversionNPBEAUDRepository : IGenericSPRepository<StmtConversionNPBEEntity, npc_sp_par_updstmt_convNPBEdetail_Result> { }

    public interface IStmtConversionInterestDetailRepository : IGenericSPRepository<StmtConversionInterestEntity, npc_sp_par_getstmt_convintdetail_Result> { }
    public interface IStmtConversionInterestAUDRepository : IGenericSPRepository<StmtConversionInterestEntity, npc_sp_par_updstmt_convintdetail_Result> { }

    public interface ISetupStmtConversionSourceUpdateDetailRepository : IGenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_getstmt_convsrcdetail_Result> { }
    public interface ISetupStmtConversionSourceUpdateAUDRepository : IGenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_updstmt_convsrcdetail_Result> { }
    public interface ISetupStmtConversionSourceUpdateListRepository : IGenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_getstmt_convsrclist_Result> { }
}