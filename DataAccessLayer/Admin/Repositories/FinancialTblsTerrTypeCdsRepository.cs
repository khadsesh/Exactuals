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
    public class FinancialTblsTerrTypeCdsRepository : GenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_getfin_typelst_Result>, IFinancialTblsTerrTypeCdsRepository
    {
        public FinancialTblsTerrTypeCdsRepository() : base(AdminProcNames.FinancialTblsTerrTypeCdsRepository)
        {
        }

        protected override List<FinancialTblsTerrTypeCdsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_typelst_Result> spResult)
        {
            List<FinancialTblsTerrTypeCdsEntity> objFinancialTerrTypeCds = new List<FinancialTblsTerrTypeCdsEntity>();
            objFinancialTerrTypeCds = (from a in spResult
                                       select new FinancialTblsTerrTypeCdsEntity
                                       {
                                           TerrTypeCd = a.terr_type_cd,
                                           TerrTypeDesc = a.terr_type_desc,

                                       }).ToList();
            return objFinancialTerrTypeCds;
        }
    }

    public class FinancialTblsTerrTypeCdsAUDRepository : GenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_updfin_typedetail_Result>, IFinancialTblsTerrTypeCdsAUDRepository
    {
        public FinancialTblsTerrTypeCdsAUDRepository() : base(AdminProcNames.FinancialTblsTerrTypeCdsAUDRepository)
        {
        }
    }

    public class FinancialTblsTerrTypeCdsDetailRepository : GenericSPRepository<FinancialTblsTerrTypeCdsEntity, npc_sp_com_getfin_typedetail_Result>, IFinancialTblsTerrTypeCdsDetailRepository
    {
        public FinancialTblsTerrTypeCdsDetailRepository() : base(AdminProcNames.FinancialTblsTerrTypeCdsDetail)
        {
        }

        protected override List<FinancialTblsTerrTypeCdsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfin_typedetail_Result> spResult)
        {
            List<FinancialTblsTerrTypeCdsEntity> objFinancialTerrTypeCds = new List<FinancialTblsTerrTypeCdsEntity>();
            objFinancialTerrTypeCds = (from a in spResult
                                       select new FinancialTblsTerrTypeCdsEntity
                                       {
                                           TerrTypeCd = a.terr_type_cd,
                                           TerrTypeDesc = a.terr_type_desc,
                                           Createdby = a.created_by,
                                           CreatedDate = Convert.ToString(a.created_dt),
                                           RevisedBy = a.revised_by,
                                           RevisedDate = Convert.ToString(a.revised_dt)

                                       }).ToList();
            return objFinancialTerrTypeCds;
        }
    }
}
