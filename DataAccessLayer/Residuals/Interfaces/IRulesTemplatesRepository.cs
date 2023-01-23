using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Territory Percentage Templates
    public interface IRulesTemplatesTerritoryPercentageTemplatesListRepository : IGenericSPRepository<RulesTemplatesTerritoryPercentageTemplatesEntity, npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result> { }
    public interface IRulesTemplatesTerritoryPercentageTemplatesAUDRepository : IGenericSPRepository<RulesTemplatesTerritoryPercentageTemplatesEntity, npc_sp_res_updTVRuleTemp_TerrPctTempDetl_Result> { }
    #endregion

    #region Territory Percentage List
    public interface IRulesTemplatesTerritoryPercentageListRepository : IGenericSPRepository<RulesTemplatesTerritoryPercentageEntity, npc_sp_res_getTVRule_Temp_TerrPctlst_Result> { }
    public interface IRulesTemplatesTerritoryPercentageDetailRepository : IGenericSPRepository<RulesTemplatesTerritoryPercentageDetailEntity, npc_sp_res_getTVRule_Temp_TerrPctDetail_Result> { }
    public interface IRulesTemplatesTerritoryPercentageAUDRepository : IGenericSPRepository<RulesTemplatesTerritoryPercentageEntity, npc_sp_res_updTVRule_Temp_TerrPctDetl_Result> { }
    #endregion
}