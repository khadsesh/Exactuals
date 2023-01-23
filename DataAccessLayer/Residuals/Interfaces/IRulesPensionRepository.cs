using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Rules Pension
    public interface IRulesPensionPercentRepository : IGenericSPRepository<RulesPensionPercentList, npc_sp_res_getTVRule_Pen_PenPctLst_Result> { }
    public interface IRulesPensionPercentAUDRepository : IGenericSPRepository<RulesPensionPercentEntity, npc_sp_res_updTVRulePen_PenPctDetl_Result> { }
    public interface IRulesPensionPercentHistoryRepository : IGenericSPRepository<RulesPensionPercentList, npc_sp_res_getTVRule_Pen_PenPctHistLst_Result> { }
    public interface IRulesPensionCeilingRepository : IGenericSPRepository<RulesPensionCeilingList, npc_sp_res_getTVRule_Pen_PenCeilingLst_Result> { }
    public interface IRulesPensionCeilingAUDRepository : IGenericSPRepository<RulesPensionCeilingEntity, npc_sp_res_updTVRulePen_PenCeilingDetl_Result> { }
    public interface IRulesPensionCeilingHistoryRepository : IGenericSPRepository<RulesPensionCeilingList, npc_sp_res_getTVRule_Pen_PenCeilingHistLst_Result> { }
    public interface IRulesPensionCodesRepository : IGenericSPRepository<RulesPensionCodesEntity, npc_sp_res_getTVRule_Pen_PenCodeLst_Result> { }
    public interface IRulesPensionCodesDetailRepository : IGenericSPRepository<RulesPensionCodesEntity, npc_sp_res_getTVRulePen_PenCodeDetl_Result> { }
    public interface IRulesPensionCodesAUDRepository : IGenericSPRepository<RulesPensionCodesEntity, npc_sp_res_updTVRulePen_PenCodeDetl_Result> { }
    #endregion
}
