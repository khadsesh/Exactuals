using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLSecurityApplication : IBLSecurityApplication
    {
        private readonly ISecurityApplicationRepository _SecurityApplicationRepo;
        private readonly ISecurityApplicationAUDRepository _SecurityApplicationAUDRepo;

        public BLSecurityApplication(ISecurityApplicationRepository securityApplicationRepo, ISecurityApplicationAUDRepository securityApplicationAUDRepo)
        {
            _SecurityApplicationRepo = securityApplicationRepo;
            _SecurityApplicationAUDRepo = securityApplicationAUDRepo;
        }

        public List<SecurityApplicationEntity> SearchSecurityApplication(SecurityApplicationEntity seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplId = seartchContext.ApplicationId };
            MainViewModel<SecurityApplicationEntity> ModelData = _SecurityApplicationRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public void AddSecurityApplication(SecurityApplicationEntity newEntity, ExceptionMessage message)
        {
            object objparams = new { @App_Id = newEntity.ApplicationId, @App_desc = newEntity.ApplicationDesc, @Porder = newEntity.PresentationOrder, @PAction = BusinessUtilities.Add };
            MainViewModel<SecurityApplicationEntity> ModelData = _SecurityApplicationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public SecurityApplicationEntity UpdateSecurityApplication(SecurityApplicationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new { @App_Id = updateEntity.ApplicationId, @App_desc = updateEntity.ApplicationDesc, @Porder = updateEntity.PresentationOrder, @PAction = BusinessUtilities.Edit };
            MainViewModel<SecurityApplicationEntity> ModelData = _SecurityApplicationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }

        public void DeleteSecurityApplicationById(object Id, ExceptionMessage message)
        {
            object objparams = new { @App_Id = Id, @App_desc = DBNull.Value, @Porder = DBNull.Value, @PAction = BusinessUtilities.Delete };
            MainViewModel<SecurityApplicationEntity> ModelData = _SecurityApplicationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }
    }
}
