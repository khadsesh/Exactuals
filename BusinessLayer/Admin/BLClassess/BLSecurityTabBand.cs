using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLSecurityTabBand : IBLSecurityTabBand
    {
        private readonly ISecurityTabBandRepository _SecurityTabBandRepo;
        private readonly ISecurityTabBandWindowAssignRepository _SecurityTabBandWindowAssignRepo;
        private readonly ISecurityTabBandWindowAssignAUDRepository _SecurityTabBandWindowAssignAUDRepo;



        public BLSecurityTabBand(
        ISecurityTabBandRepository SecurityTabBandRepo,
        ISecurityTabBandWindowAssignRepository SecurityTabBandWindowAssignRepo,
        ISecurityTabBandWindowAssignAUDRepository SecurityTabBandWindowAssignAUDRepo
            )
        {
            _SecurityTabBandRepo = SecurityTabBandRepo;
            _SecurityTabBandWindowAssignRepo = SecurityTabBandWindowAssignRepo;
            _SecurityTabBandWindowAssignAUDRepo = SecurityTabBandWindowAssignAUDRepo;
        }

        public void AddRemoveWindowsTabAssign(List<SecurityTabBandEntity> lstSecurityTabBandEntity, ExceptionMessage message)
        {
            lstSecurityTabBandEntity.ForEach(securityTabBandEntity =>
            {
                object objparams = new
                {
                    @this_window_id = securityTabBandEntity.WindowId ,
                    @window_id_AS   = securityTabBandEntity.AssignWindowId,
                    @window_id_UA   = securityTabBandEntity.UnassignWindowId,
                    
                };
                MainViewModel<SecurityTabBandEntity> ModelData = _SecurityTabBandWindowAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            });
        }

        public List<SecurityTabBandEntity> GetWindowsTab(SecurityTabBandEntity entity, ExceptionMessage message)
        {
            object objparams = new { @PWindowID = entity.WindowId };
            MainViewModel<SecurityTabBandEntity> ModelData = _SecurityTabBandRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public List<SecurityTabBandEntity> GetWindowsTabAssign(SecurityTabBandEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @window_type_cd = entity.SystemCode,
                @window_id = entity.WindowId,
                @tag_like = entity.TagLike,
                @name_like = entity.NameLike,
            };
            MainViewModel<SecurityTabBandEntity> ModelData = _SecurityTabBandWindowAssignRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
    }
}
