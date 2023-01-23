using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class FinancialGLCodesRepository : GenericSPRepository<FinancialGLCodesEntity, npc_sp_com_flysrc_glacctsrch_Result>, IFinancialGLCodesRepository
    {
        public FinancialGLCodesRepository() : base(AdminProcNames.FinancialGLCodesRepository)
        {
        }

        protected override List<FinancialGLCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_flysrc_glacctsrch_Result> spResult)
        {
            List<FinancialGLCodesEntity> objFinancialGLCodesList = new List<FinancialGLCodesEntity>();
            objFinancialGLCodesList = (from a in spResult
                                       select new FinancialGLCodesEntity
                                       {
                                           GLSourceCode = a.gl_source_cd,
                                           GLCode = a.gl_cd,
                                           Level1 = a.lvl1,
                                           Level2 = a.lvl2,
                                           Level3 = a.lvl3,
                                           Level4 = a.lvl4,
                                           Level5 = a.lvl5,
                                           Level6 = a.lvl6,
                                           GLDescription = a.gl_desc,
                                           Level = a.lvl,
                                           FormattedEffectiveDate = a.eff_dt,
                                           FormattedExpirationDate = a.exp_dt
                                       }).ToList();
            return objFinancialGLCodesList;
        }
    }

    public class FinancialGLCodesDetailRepository : GenericSPRepository<FinancialGLCodesEntity, npc_sp_com_getgl_cddetail_Result>, IFinancialGLCodesDetailRepository
    {
        public FinancialGLCodesDetailRepository() : base(AdminProcNames.FinancialGLCodesDetailRepository)
        {
        }

        protected override List<FinancialGLCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_cddetail_Result> spResult)
        {
            List<FinancialGLCodesEntity> objFinancialGLCodesDetailList = new List<FinancialGLCodesEntity>();
            objFinancialGLCodesDetailList = (from a in spResult
                                             select new FinancialGLCodesEntity
                                             {
                                                 GLSourceCode = a.gl_source_cd,
                                                 GLCode = a.gl_cd,
                                                 Level1 = a.lvl1,
                                                 Level2 = a.lvl2,
                                                 Level3 = a.lvl3,
                                                 Level4 = a.lvl4,
                                                 Level5 = a.lvl5,
                                                 Level6 = a.lvl6,
                                                 GLDescription = a.gl_desc,
                                                 FormattedEffectiveDate = a.eff_dt,
                                                 FormattedExpirationDate = a.exp_dt,
                                                 ReleaseToMarketCode = a.r2m_cd,
                                                 OutsideDistributionIndicator = a.outside_dist_ind,
                                                 ReverseSignIndicator = Convert.ToBoolean(a.reverse_sign_ind),
                                                 ExcludItemMappingIndicator = Convert.ToBoolean(a.exclude_item_mapping_ind),
                                                 Createdby = a.created_by,
                                                 CreatedDate = a.created_dt,
                                                 RevisedBy = a.revised_by,
                                                 RevisedDate = a.revised_dt
                                             }).ToList();
            return objFinancialGLCodesDetailList;
        }
    }

    public class FinancialGLCodesAUDRepository : GenericSPRepository<FinancialGLCodesEntity, npc_sp_com_updgl_cddetail_Result>, IFinancialGLCodesAUDRepository
    {
        public FinancialGLCodesAUDRepository() : base(AdminProcNames.FinancialGLCodesAUDRepository)
        {
        }
    }

    public class FinancialGLUpdateGLCodesRepository : GenericSPRepository<FinancialGLUpdateCodesEntity, npc_sp_com_getgl_updatedetail_Result>, IFinancialGLUpdateGLCodesRepository
    {
        public FinancialGLUpdateGLCodesRepository() : base(AdminProcNames.FinancialGLUpdateGLCodesRepository)
        {
        }

        protected override List<FinancialGLUpdateCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getgl_updatedetail_Result> spResult)
        {
            List<FinancialGLUpdateCodesEntity> objFinancialGLCodesList = new List<FinancialGLUpdateCodesEntity>();
            objFinancialGLCodesList = (from a in spResult
                                       select new FinancialGLUpdateCodesEntity
                                       {
                                           GLDescription = a.gl_desc,
                                           GLCode = a.gl_cd,
                                           ReleaseToMarketCode = a.r2m_cd,
                                           ReleaseToMarketCodeOverrideIndicator = a.r2m_cd_override_ind,
                                           TerritoryCode = a.terr_cd,
                                           TerritoryCodeOverrideIndicator = a.terr_cd_override_ind,
                                           ExcludItemMappingIndicator = a.exclude_item_mapping_ind
                                       }).ToList();
            return objFinancialGLCodesList;
        }
    }

    public class FinancialGLUpdateGLCodesAUDRepository : GenericSPRepository<FinancialGLCodesEntity, npc_sp_com_updgl_updatedetail_Result>, IFinancialGLUpdateGLCodesAUDRepository
    {
        public FinancialGLUpdateGLCodesAUDRepository() : base(AdminProcNames.FinancialGLUpdateGLCodesAUDRepository)
        {
        }
    }
}
