using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System;


namespace DataAccessLayer.Admin.Repositories
{
    public class FinancialTblsLangCodesRepository : GenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_getfin_langlst_Result>, IFinancialTblsLangCodesRepository
    {
        public FinancialTblsLangCodesRepository() : base(AdminProcNames.FinancialLangCodesRepository)
        {
        }

        protected override List<FinancialTblsLangCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_langlst_Result> spResult)
        {
            List<FinancialTblsLangCodesEntity> objFinancialLangCodes = new List<FinancialTblsLangCodesEntity>();
            objFinancialLangCodes = (from a in spResult
                                       select new FinancialTblsLangCodesEntity
                                       {
                                           LangCd = a.lang_cd,
                                           LangNm = a.lang_nm,

                                       }).ToList();
            return objFinancialLangCodes;
        }
    }

    public class FinancialTblsLangCodesAUDRepository : GenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_updfin_langdetail_Result>, IFinancialTblsLangCodesAUDRepository
    {
        public FinancialTblsLangCodesAUDRepository() : base(AdminProcNames.FinancialLangCodesAUDRepository)
        {
        }
    }

    public class FinancialTblsLangCodesDetailRepository : GenericSPRepository<FinancialTblsLangCodesEntity, npc_sp_com_getfin_langdetail_Result>, IFinancialTblsLangCodesDetailRepository
    {
        public FinancialTblsLangCodesDetailRepository() : base(AdminProcNames.FinancialTblsLangCodesDetailRepository)
        {
        }

        protected override List<FinancialTblsLangCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_langdetail_Result> spResult)
        {
            List<FinancialTblsLangCodesEntity> objFinancialLangCodes = new List<FinancialTblsLangCodesEntity>();
            objFinancialLangCodes = (from a in spResult
                                       select new FinancialTblsLangCodesEntity
                                       {
                                           LangCd = a.lang_cd,
                                           LangNm = a.lang_nm,
                                           Createdby = a.created_by,
                                           CreatedDate = Convert.ToString(a.created_dt),
                                           RevisedBy = a.revised_by,
                                           RevisedDate = Convert.ToString(a.revised_dt)

                                       }).ToList();
            return objFinancialLangCodes;
        }
    }
}

