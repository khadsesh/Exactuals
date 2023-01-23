using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLSecurityWindow : IBLSecurityWindow
    {
        private readonly ISecurityWindowRepository _SecurityWindowRepo;
        private readonly ISecurityWindowAssignStatusRepository _SecurityWindowAssignStatusRepo;
        private readonly ISecurityWindowAssignUnassignAUDRepository _SecurityWindowAssignUnassignAUDRepo;
        private readonly ISecurityWindowDetailRepository _SecurityWindowDetailRepo;
        private readonly ISecurityWindowAUDRepository _SecurityWindowAUDRepo;
                
        public BLSecurityWindow(ISecurityWindowRepository SecurityWindowRepo, ISecurityWindowAUDRepository SecurityWindowAUDRepo, ISecurityWindowAssignStatusRepository SecurityWindowAssignStatusRepo, ISecurityWindowAssignUnassignAUDRepository SecurityWindowAssignUnassignAUDRepository, ISecurityWindowDetailRepository SecurityWindowDetailRepository)
        {
            _SecurityWindowRepo = SecurityWindowRepo;
            _SecurityWindowDetailRepo = SecurityWindowDetailRepository;
            _SecurityWindowAUDRepo = SecurityWindowAUDRepo;

            _SecurityWindowAssignStatusRepo = SecurityWindowAssignStatusRepo;
            _SecurityWindowAssignUnassignAUDRepo= SecurityWindowAssignUnassignAUDRepository;
        }

        public List<SecurityWindowEntity> SearchSecurityWindow(SecurityWindowEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplid = searchContext.ApplicationId, @PRoleid = searchContext.RoleId, @PWinid = searchContext.WindowId };            
            MainViewModel<SecurityWindowEntity> ModelData = _SecurityWindowRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public SecurityWindowEntity GetSecurityWindowDetail(SecurityWindowEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplid = searchContext.ApplicationId, @PRoleid = searchContext.RoleId, @PWinid = searchContext.WindowId };
            MainViewModel<SecurityWindowEntity> ModelData = _SecurityWindowDetailRepo.GetSPData(objparams, message);
            return ModelData.EntityList[0];
        }

        public SecurityWindowEntity ADUSecurityWindow(SecurityWindowEntity AUDEntity, ExceptionMessage message)
        {
            char mode = new char();
            switch (AUDEntity.Flag)
            {
                case BusinessModelEntities.HelperClasses.ActionFlags.Add:
                    mode = BusinessUtilities.Add;
                    break;
                case BusinessModelEntities.HelperClasses.ActionFlags.Update:
                    mode = BusinessUtilities.Edit;
                    break;
                case BusinessModelEntities.HelperClasses.ActionFlags.Delete:
                    mode = BusinessUtilities.Delete;
                    break;
                default:
                    break;
            }

            object objparams = new
            {
                @PApplid = AUDEntity.ApplicationId,
                @PRoleid = AUDEntity.RoleId,
                @PWinid = AUDEntity.WindowId,
                @PWin_tag = AUDEntity.WindowTag,
                @PWin_desc = AUDEntity.WindowDescription,
                @PWin_type = AUDEntity.WindowTypeCode,
                @Ppag_nm = AUDEntity.PageName,
                @Pview_ind = AUDEntity.ViewIndicator,
                @Pcopy_ind = AUDEntity.CopyIndicator,
                @Pinsert_ind = AUDEntity.InsertIndicator,
                @Pupdate_ind = AUDEntity.UpdateIndicator,
                @Pdelete_ind = AUDEntity.DeleteIndicator,
                @PRep_desc = AUDEntity.ReportDescription,
                @PDet_winid = AUDEntity.DetailWindowId,
                @PSrch_winid = AUDEntity.SearchWindowId,
                @Ptab_ind = AUDEntity.TabIndicator,
                @Pimage_nm = AUDEntity.ImageFileName,
                @PAssignedTo = AUDEntity.AssignToCurrentRole,
                @PAction = mode
            };
            MainViewModel<SecurityWindowEntity> ModelData = _SecurityWindowAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        public List<SecurityWindowEntity> GetSecurityWindowAssignStatus(SecurityWindowEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PAppid = searchContext.ApplicationId, @PRoleid = searchContext.RoleId };
            MainViewModel<SecurityWindowEntity> ModelData = _SecurityWindowAssignStatusRepo.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public void UpdateWindowAssignUnAssignStatus(SecurityWindowEntity entity, ExceptionMessage message)
        {
            List<WindowAssignUnAssignedStatus> objWinIdAssign = new List<WindowAssignUnAssignedStatus>();
            objWinIdAssign = (from assign in entity.AssignUnassignList
                              where assign.Status
                              select assign).ToList();

            List<WindowAssignUnAssignedStatus> objWinIdUnAssign = new List<WindowAssignUnAssignedStatus>();
            objWinIdUnAssign = (from unassign in entity.AssignUnassignList
                                where !unassign.Status
                                select unassign).ToList();

            int MaxLength = objWinIdAssign.Count >= objWinIdUnAssign.Count ? objWinIdAssign.Count : objWinIdUnAssign.Count;
            object objparams;
            StringBuilder strErrorMsg = new StringBuilder();
            for (int i = 0; i < MaxLength; i++)
            {
                objparams = new
                {
                    @PAppid = entity.ApplicationId,
                    @PRoleid = entity.RoleId,
                    @PAWinid = (objWinIdAssign.Count - 1) >= i ? (int?)objWinIdAssign[i].WindowId : null,
                    @PUWinid = (objWinIdUnAssign.Count - 1) >= i ? (int?)objWinIdUnAssign[i].WindowId : null,
                };
                MainViewModel<SecurityWindowEntity> ModelData = _SecurityWindowAssignUnassignAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
                if (!message.Status)
                    strErrorMsg.Append("<br>"+ (objWinIdAssign[i].windowDescription.Split('-'))[1] + " - " + message.LastUserMessage);
            }

            if (strErrorMsg.ToString().Length > 0)
            {
                message.Fail();
                message.LastUserMessage = "Update Incomplete.<br>" + strErrorMsg.ToString();
            }
        }        
    }
}
