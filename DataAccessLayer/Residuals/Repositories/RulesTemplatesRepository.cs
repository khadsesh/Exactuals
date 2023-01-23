using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Territory Percentage Templates
    public class RulesTemplatesTerritoryPercentageTemplatesListRepository : GenericSPRepository<RulesTemplatesTerritoryPercentageTemplatesEntity, npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result>, IRulesTemplatesTerritoryPercentageTemplatesListRepository
    {
        public RulesTemplatesTerritoryPercentageTemplatesListRepository() : base(ResProcNames.RulesTemplatesTerritoryPercentageList)
        {
        }
        protected override List<RulesTemplatesTerritoryPercentageTemplatesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Temp_TerrPctTemplateLst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTemplatesTerritoryPercentageTemplatesEntity
                    {
                        TerritoryPercentageTemplateId = a.terr_pct_template_id,
                        TerritoryPercentageTemplateDesc = a.terr_pct_template_desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class RulesTemplatesTerritoryPercentageTemplatesAUDRepository : GenericSPRepository<RulesTemplatesTerritoryPercentageTemplatesEntity, npc_sp_res_updTVRuleTemp_TerrPctTempDetl_Result>, IRulesTemplatesTerritoryPercentageTemplatesAUDRepository
    {
        public RulesTemplatesTerritoryPercentageTemplatesAUDRepository() : base(ResProcNames.RulesTemplatesTerritoryPercentageAUD)
        {
        }
    }
    #endregion

    #region Territory Percentage List
    public class RulesTemplatesTerritoryPercentageListRepository : GenericSPRepository<RulesTemplatesTerritoryPercentageEntity, npc_sp_res_getTVRule_Temp_TerrPctlst_Result>, IRulesTemplatesTerritoryPercentageListRepository
    {
        public RulesTemplatesTerritoryPercentageListRepository() : base(ResProcNames.RulesTemplatesTerritoryList)
        {
        }

        protected override List<RulesTemplatesTerritoryPercentageEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Temp_TerrPctlst_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTemplatesTerritoryPercentageEntity
                    {
                        TerritoryPercentId = a.terr_pct_id,
                        TerritoryPercentTemplateId = a.terr_pct_template_id,
                        TerritoryName = a.No_column_name1,
                        Percentage = a.No_column_name2
                    }).ToList();
        }
    }

    public class RulesTemplatesTerritoryPercentageDetailRepository : GenericSPRepository<RulesTemplatesTerritoryPercentageDetailEntity, npc_sp_res_getTVRule_Temp_TerrPctDetail_Result>, IRulesTemplatesTerritoryPercentageDetailRepository
    {
        public RulesTemplatesTerritoryPercentageDetailRepository() : base(ResProcNames.RulesTemplatesTerritoryDetail)
        {
        }

        protected override List<RulesTemplatesTerritoryPercentageDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTVRule_Temp_TerrPctDetail_Result> spResult)
        {
            return (from a in spResult
                    select new RulesTemplatesTerritoryPercentageDetailEntity
                    {
                        TerritoryPercentId = a.terr_pct_id,
                        TerritoryCode = a.terr_cd,
                        TerritoryName = a.terr_nm,
                        Percentage = a.No_column_name1,
                        TerritoryDesc = a.No_column_name2
                    }).ToList();
        }
    }

    public class RulesTemplatesTerritoryPercentageAUDRepository : GenericSPRepository<RulesTemplatesTerritoryPercentageEntity, npc_sp_res_updTVRule_Temp_TerrPctDetl_Result>, IRulesTemplatesTerritoryPercentageAUDRepository
    {
        public RulesTemplatesTerritoryPercentageAUDRepository() : base(ResProcNames.RulesTemplatesTerritoryAUD)
        {
        }
    }
    #endregion
}