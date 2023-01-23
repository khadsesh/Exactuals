using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IStmtIncomingGroupRepository : IGenericSPRepository<StmtIncomingGroupGridModel, npc_sp_par_getstmt_incoming_contlist_Result> { }
    public interface IStmtIncomingGroupDetailRepository : IGenericSPRepository<StmtIncomingGroupDetailEntity, npc_sp_par_getstmt_incoming_contdetail_Result> { }
    public interface IStmtIncomingGroupAUDRepository : IGenericSPRepository<StmtIncomingGroupDetailEntity, npc_sp_par_updstmt_incoming_contdetail_Result> { }

    public interface IStmtIncomingGroupPymtListRepository : IGenericSPRepository<StmtIncomingGroupPymtGridModel, npc_sp_par_getstmt_incoming_pymtlist_Result> { }
    public interface IStmtIncomingGroupPymtDetailRepository : IGenericSPRepository<StmtIncomingGroupPymtDetailEntity, npc_sp_par_getstmt_incoming_pymtdetail_Result> { }
    public interface IStmtIncomingGroupPymtAUDRepository : IGenericSPRepository<StmtIncomingGroupPymtDetailEntity, npc_sp_par_updstmt_incoming_pymtdetail_Result> { }

    public interface IStmtIncomingGroupFreqListRepository : IGenericSPRepository<StmtIncomingGroupFreqGridModel, npc_sp_par_getstmt_incoming_freqlist_Result> { }
    public interface IStmtIncomingGroupFreqDetailRepository : IGenericSPRepository<StmtIncomingGroupFreqDetailEntity, npc_sp_par_getstmt_incoming_freqdetail_Result> { }
    public interface IStmtIncomingGroupFreqAUDRepository : IGenericSPRepository<StmtIncomingGroupFreqDetailEntity, npc_sp_par_updstmt_incoming_freqdetail_Result> { }
}
