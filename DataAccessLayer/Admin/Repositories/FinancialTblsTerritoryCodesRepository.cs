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
    public class FinancialTblsTerritoryCodesListRepository : GenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_getfin_terrlst_Result>, IFinancialTblsTerritoryCodesListRepository
    {
        public FinancialTblsTerritoryCodesListRepository() : base(AdminProcNames.FinancialTblsTerritoryCodesListRepository)
        {

        }

        protected override List<FinancialTblsTerritoryCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_terrlst_Result> spResult)
        {
            List<FinancialTblsTerritoryCodesEntity> lstFinancialTblsTreeView = new List<FinancialTblsTerritoryCodesEntity>();

            lstFinancialTblsTreeView = (from a in spResult
                                        select new FinancialTblsTerritoryCodesEntity
                                        {
                                            TerritoryId = a.ID,
                                            TerritoryParentId = a.ID2,
                                            ShortName = a.short_nm,
                                            LanguageCode = a.lang_cd,
                                            TerritoryTypeCode = a.terr_type_cd,
                                            LevelNo = a.level_no,
                                            ValidBeginingDate = a.valid_beg_dt,
                                            ValidEndDate = a.valid_end_dt,
                                            RootTerritory = a.root_terr,
                                            TerritoryName = a.terr_nm,
                                        }).ToList();
            return lstFinancialTblsTreeView;


        }

    }
    public class FinancialTblsTerritoryCodesDetailRepository : GenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_getfin_terrdetail_Result>, IFinancialTblsTerritoryCodesDetailRepository
    {
        public FinancialTblsTerritoryCodesDetailRepository() : base(AdminProcNames.FinancialTblsTerritoryCodesDetailRepository)
        {

        }
        protected override List<FinancialTblsTerritoryCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_terrdetail_Result> spResult)
        {
            List<FinancialTblsTerritoryCodesEntity> lstFinancialTblsTerritoryCodesEntity = new List<FinancialTblsTerritoryCodesEntity>();

            lstFinancialTblsTerritoryCodesEntity = (from a in spResult
                                                    select new FinancialTblsTerritoryCodesEntity
                                                    {
                                                        ShortName = a.short_nm,
                                                        LanguageCode = a.lang_cd,
                                                        TerritoryTypeCode = a.terr_type_cd,
                                                        TerritoryName = a.terr_nm,
                                                        TerritoryCode = a.terr_cd,
                                                        TerritoryTypeDescription = a.terr_type_desc,
                                                        ValidBeginingDate = a.valid_beg_dt,
                                                        ValidEndDate = a.valid_end_dt,
                                                        EraInsertDate = a.era_insert_dt,
                                                        EraInsertUserId = a.era_insert_userid,
                                                        EraUpdateUserId = a.era_update_userid,
                                                        EraUpdateDate = a.era_update_dt,
                                                        Createdby = a.created_by,
                                                        CreatedDate = Convert.ToString(a.created_dt),
                                                        RevisedBy = a.revised_by,
                                                        RevisedDate = Convert.ToString(a.revised_dt)
                                                    }).ToList();
            return lstFinancialTblsTerritoryCodesEntity;
        }

    }

    public class FinancialTblsTerritoryCodesDetailAUDRepository : GenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_updfin_terrdetail_Result>, IFinancialTblsTerritoryCodesDetailAUDRepository
    {
        public FinancialTblsTerritoryCodesDetailAUDRepository() : base(AdminProcNames.FinancialTblsTerritoryCodesDetailAUDRepository)
        {

        }
    }

    public class FinancialTblsTerritoryCodesCopyMoveRepository : GenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_com_updfin_terrlstcm_Result>, IFinancialTblsTerritoryCodesCopyMoveRepository
    {
        public FinancialTblsTerritoryCodesCopyMoveRepository() : base(AdminProcNames.FinancialTblsTerritoryCodesCopyMoveRepository)
        {

        }
    }


}
