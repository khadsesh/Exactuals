using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    public class AvailabilityDatesEditListRepository : GenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_get_product_availablity_date_edit_mode_Result>, IAvailabilityDatesEditListRepository
    {
        public AvailabilityDatesEditListRepository() : base(ResProcNames.AvailabilityDatesEditList)
        {
        }
        protected override List<AvailabilityDatesGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_availablity_date_edit_mode_Result> spResult)
        {
            return (from a in spResult
                    select new AvailabilityDatesGridModel
                    {
                        ProductId = a.product_id,
                        MPMNumber = a.mpm_number,
                        FamilyTitle = a.family_title,
                        ProductTitle = a.product_title,
                        IssueTitle = a.issue_title,
                        R2MGroupCode = a.r2m_group_cd,
                        R2MCode = a.r2m_cd,
                        R2MGroupDesc = a.r2m_group_desc,
                        PlatformId = a.platform_id,
                        PlatformName = a.platform_name,
                        FromDate = a.availability_from,
                        ToDate = a.availability_to,
                        AvailabilityId = a.avail_id
                    }).ToList();
        }
    }

    public class AvailabilityDatesAddListRepository : GenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_get_product_availablity_date_add_mode_Result>, IAvailabilityDatesAddListRepository
    {
        public AvailabilityDatesAddListRepository() : base(ResProcNames.AvailabilityDatesAddList)
        {
        }
        protected override List<AvailabilityDatesGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_get_product_availablity_date_add_mode_Result> spResult)
        {
            return (from a in spResult
                    select new AvailabilityDatesGridModel
                    {
                        ProductId = a.product_id,
                        MPMNumber = a.mpm_number,
                        FamilyTitle = a.family_title,
                        ProductTitle = a.product_title,
                        IssueTitle = a.issue_title,
                        R2MGroupCode = a.r2m_group_cd,
                        R2MCode = a.r2m_cd,
                        R2MGroupDesc = a.r2m_group_desc,
                        PlatformId = a.platform_id,
                        PlatformName = a.platform_name,
                        FromDate = a.availability_from,
                        ToDate = a.availability_to,
                        AvailabilityId = a.avail_id
                    }).ToList();
        }
    }

    public class AvailabilityDatesAUDRepository : GenericSPRepository<AvailabilityDatesGridModel, npc_sp_res_upd_product_availablity_date_Result>, IAvailabilityDatesAUDRepository
    {
        public AvailabilityDatesAUDRepository() : base(ResProcNames.AvailabilityDatesAUD)
        {
        }

        protected override List<AvailabilityDatesGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_upd_product_availablity_date_Result> spResult)
        {
            return (from a in spResult
                    select new AvailabilityDatesGridModel
                    {
                        Error = a.Error_Num
                    }).ToList();
        }
    }
}