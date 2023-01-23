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

    public class BLSecurityRole : IBLSecurityRole
    {
        private readonly ISecurityRoleRepository _SecurityRoleRepo;
        private readonly ISecurityRoleDetailRepository _SecurityRoleDetailRepo;
        private readonly ISecurityRoleDetailAUDRepository _SecurityRoleDetailAUDRepo;
        private readonly ISecurityRoleAssignRepository _SecurityRoleAssignRepo;
        private readonly ISecurityRoleAssignAUDRepository _SecurityRoleAssignAUDRepo;
        public BLSecurityRole(
            ISecurityRoleRepository SecurityRoleRepo,
            ISecurityRoleDetailRepository SecurityRoleDetailRepo,
            ISecurityRoleDetailAUDRepository SecurityRoleDetailAUDRepo,
            ISecurityRoleAssignRepository SecurityRoleAssignRepo,
            ISecurityRoleAssignAUDRepository SecurityRoleAssignAUDRepo
            )
        {
            _SecurityRoleRepo = SecurityRoleRepo;
            _SecurityRoleDetailRepo = SecurityRoleDetailRepo;
            _SecurityRoleDetailAUDRepo = SecurityRoleDetailAUDRepo;
            _SecurityRoleAssignRepo = SecurityRoleAssignRepo;
            _SecurityRoleAssignAUDRepo = SecurityRoleAssignAUDRepo;
        }

        public void AddSecurityRole(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public List<SecurityRoleEntity> GetSecurityRoles(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = new { @PApplId = entity.ApplicationId, @PRoleId=DBNull.Value };
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public List<SecurityRoleEntity> GetSecurityRoleAssign(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = new { @PApplId = entity.ApplicationId };
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleAssignRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public SecurityRoleEntity GetSecurityRoleDetail(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = new { @PApplId = entity.ApplicationId, @PRoleId = entity.RoleId };
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleDetailRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList[0];
        }

        public void UpadateSecurityRoleAssign(List<SecurityRoleEntity> lstSecurityRoleEntity, ExceptionMessage message)
        {
            lstSecurityRoleEntity.ForEach(securityRoleEntity => {
                object objparams = SetUpdateAssignParams(securityRoleEntity);
                MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            });
        }

        public SecurityRoleEntity UpdateSecurityRole(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Edit);
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }

        public void DeleteSecurityRole(SecurityRoleEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            MainViewModel<SecurityRoleEntity> ModelData = _SecurityRoleDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        private object SetSaveUpdateParams(SecurityRoleEntity newEntity, char action)
        {
            object objparams = new
            {
                @PApplid= newEntity.ApplicationId,
                @Role_Id =newEntity.RoleId,
                @Role_desc= newEntity.RoleDescription,
                @PAssignedTo= newEntity.AssignTo,
                @role_copy= newEntity.RoleCopy ,
                @Ppii_mask_ind = newEntity.MaskedInd,
                @PAction = action

            };
            return objparams;
        }

        private object SetUpdateAssignParams(SecurityRoleEntity newEntity)
        {
            object objparams = new
            {
                @PAppid = newEntity.ApplicationId,
                @PARoleid = newEntity.AssignRoleId,
                @PURoleid = newEntity.UnassignRoleId
            };
            return objparams;
        }

       
    }
}
