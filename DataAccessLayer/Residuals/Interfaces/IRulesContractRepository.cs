using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Rules Contract Due Dates
    public interface IRulesContractDueDatesListRepository : IGenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_getcon_converduedatelst_Result> { }
    public interface IRulesContractDueDatesDetailRepository : IGenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_getcon_converduedate_Result> { }
    public interface IRulesContractDueDatesAUDRepository : IGenericSPRepository<RulesContractDueDatesEntity, npc_sp_res_updcon_converduedate_Result> { }
    #endregion

    #region Rules Contract Pension Groups
    public interface IRulesContractPensionGroupsListRepository : IGenericSPRepository<RulesContractPensionGroupsGridModel, npc_sp_res_getcon_conpengrplst_Result> { }
    public interface IRulesContractPensionGroupsDetailRepository : IGenericSPRepository<RulesContractPensionGroupsGridModel, npc_sp_res_getcon_conpengrpdetl_Result> { }
    public interface IRulesContractPensionGroupsAUDRepository : IGenericSPRepository<RulesContractPensionGroupsEntity, npc_sp_res_updcon_conpengrpdetl_Result> { }
    #endregion

    #region Rules Contract Allocation
    public interface IRulesContractAllocationListRepository : IGenericSPRepository<RulesContractAllocationEntity, npc_sp_res_getcon_converalloclst_Result> { }
    public interface IRulesContractAllocationDetailRepository : IGenericSPRepository<RulesContractAllocationEntity, npc_sp_res_getcon_converallocdetail_Result> { }
    public interface IRulesContractAllocationAUDRepository : IGenericSPRepository<RulesContractAllocationEntity, npc_sp_res_updcon_converallocdetail_Result> { }
    #endregion

    #region Rules Contract Hierarchy
    public interface IRulesContractGuildDetailRepository : IGenericSPRepository<RulesContractGuildEntity, npc_sp_res_getcon_conguilddetaillst_Result> { }
    public interface IRulesContractGuildAUDRepository : IGenericSPRepository<RulesContractGuildEntity, npc_sp_res_updcon_conguilddetail_Result> { }

    public interface IRulesContractContractDetailRepository : IGenericSPRepository<RulesContractContractEntity, npc_sp_res_getcon_condetail_Result> { }
    public interface IRulesContractContractAUDRepository : IGenericSPRepository<RulesContractContractEntity, npc_sp_res_updcon_condetail_net_Result> { }

    public interface IRulesContractVersionDetailRepository : IGenericSPRepository<RulesContractVersionEntity, npc_sp_res_getcon_converdetail_Result> { }
    public interface IRulesContractVersionAUDRepository : IGenericSPRepository<RulesContractVersionEntity, npc_sp_res_updcon_converdetail_net_Result> { }
    #endregion
}