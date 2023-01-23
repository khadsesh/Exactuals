using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class SecurityApplicationRepository : GenericSPRepository<SecurityApplicationEntity, npc_sp_com_getsec_appl_Result>, ISecurityApplicationRepository
    {
        public SecurityApplicationRepository() : base(AdminProcNames.SecurityApplicationRepository)
        {
        }

        protected override List<SecurityApplicationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_appl_Result> spResult)
        {
            List<SecurityApplicationEntity> objSecuirtyApplicationList = new List<SecurityApplicationEntity>();
            objSecuirtyApplicationList = (from a in spResult
                                          select new SecurityApplicationEntity
                                          {
                                              ApplicationId = a.application_id,
                                              ApplicationDesc = a.application_desc,
                                              PresentationOrder = a.presentation_order,
                                              Createdby = a.created_by,
                                              CreatedDate = a.created_dt,
                                              RevisedBy = a.revised_by,
                                              RevisedDate = a.revised_dt
                                          }).ToList();
            return objSecuirtyApplicationList;
        }
    }

    public class SecurityApplicationAUDRepository : GenericSPRepository<SecurityApplicationEntity, npc_sp_com_updsec_winuserassign_Result>, ISecurityApplicationAUDRepository
    {
        public SecurityApplicationAUDRepository() : base(AdminProcNames.SecurityApplicationAUDRepository)
        {
        }
    }
}
