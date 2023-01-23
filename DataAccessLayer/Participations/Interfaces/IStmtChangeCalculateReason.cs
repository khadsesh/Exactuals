using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IStmtChangeCalculateReasonListRepository : IGenericSPRepository<StmtChangeCalculateReasonEntity, npc_sp_par_getstmt_changecalcrsn_stmtlst_Result> { }
    public interface IStmtChangeCalculateReasonAUDRepository : IGenericSPRepository<StmtChangeCalculateReasonEntity, npc_sp_par_updstmt_changecalcrsn_Result> { }
    public interface IStmtChangeCalculateReasonValidateContractGroupRepository : IGenericSPRepository<StmtChangeCalculateReasonValidateContractGroupEntity, npc_sp_par_validate_group_for_roll_back_Result> { }
    public interface IStmtChangeCalculateReasonRollbackContractGroupRepository : IGenericSPRepository<StmtChangeCalculateReasonValidateContractGroupEntity, npc_sp_par_roll_back_contract_group_Result> { }

}