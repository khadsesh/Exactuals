using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class SecurityTabBandRepository : GenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_wintab_Result>, ISecurityTabBandRepository
    {
        public SecurityTabBandRepository() : base(AdminProcNames.SecurityTabBandRepository)
        {
        }

        protected override List<SecurityTabBandEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_wintab_Result> spResult)
        {
            List<SecurityTabBandEntity> objSecuirtyTabBandList = new List<SecurityTabBandEntity>();
            objSecuirtyTabBandList = (from a in spResult
                                      select new SecurityTabBandEntity
                                      {
                                          WindowDescription = a.window_desc,
                                          WindowTag = a.window_tag,
                                          ChildId = a.child_id
                                      }).ToList();
            return objSecuirtyTabBandList;
        }
    }

    public class SecurityTabBandWindowAssignRepository : GenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_winobjassign_Result>, ISecurityTabBandWindowAssignRepository
    {
        public SecurityTabBandWindowAssignRepository() : base(AdminProcNames.SecurityTabBandWindowAssignRepository)
        {
        }

        protected override List<SecurityTabBandEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_winobjassign_Result> spResult)
        {
            List<SecurityTabBandEntity> objSecuirtyTabBandList = new List<SecurityTabBandEntity>();
            objSecuirtyTabBandList = (from a in spResult
                                      select new SecurityTabBandEntity
                                      {
                                          WindowDescription = a.window_desc,
                                          WindowId = a.window_id,
                                          Status = a.status
                                      }).ToList();
            return objSecuirtyTabBandList;
        }
    }

    public class SecurityTabBandWindowAssignAUDRepository : GenericSPRepository<SecurityTabBandEntity, npc_sp_com_getsec_wintab_Result>, ISecurityTabBandWindowAssignAUDRepository
    {
        public SecurityTabBandWindowAssignAUDRepository() : base(AdminProcNames.SecurityTabBandWindowAssignAUDRepository)
        {
        }

       
    }



}
