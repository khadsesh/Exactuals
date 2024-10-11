using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLSecurityUser : IBLSecurityUser
    {
        private readonly ISecurityUserRepository _SecurityUserRepo;
        private readonly ISecurityUserAUDRepository _SecurityUserAUDRepo;
        private readonly ISecurityUserDetailRepository _SecurityUserDetailRepo;
        private readonly ISecurityUserSearchRepository _SecurityUserSearchRepo;
        private readonly ISecurityUserAssignRepository _SecurityUserAssignRepo;
        private readonly ISecurityUserAssignAUDRepository _SecurityUserAssignAUDRepo;
        private readonly ISecurityUserContractAssignAUDRepository _SecurityUserContractAssignAUDRepository;
        private readonly ISecurityUserContractAssignResidualAUDRepository _SecurityUserContractAssignResidualAUDRepository;
        public BLSecurityUser(ISecurityUserRepository securityUserRepo, ISecurityUserAUDRepository securityUserAUDRepo,
            ISecurityUserDetailRepository securityUserDetailRepo, ISecurityUserSearchRepository securityUserSearchRepo,
            ISecurityUserAssignRepository securityUserAssignRepo, ISecurityUserAssignAUDRepository securityUserAssignAUDRepo,
            ISecurityUserContractAssignAUDRepository securityUserContractAssignAUDRepository,
            ISecurityUserContractAssignResidualAUDRepository securityUserContractAssignResidualAUDRepository
            )
        {
            _SecurityUserRepo = securityUserRepo;
            _SecurityUserAUDRepo = securityUserAUDRepo;
            _SecurityUserDetailRepo = securityUserDetailRepo;
            _SecurityUserSearchRepo = securityUserSearchRepo;
            _SecurityUserAssignRepo = securityUserAssignRepo;
            _SecurityUserAssignAUDRepo = securityUserAssignAUDRepo;
            _SecurityUserContractAssignAUDRepository = securityUserContractAssignAUDRepository;
            _SecurityUserContractAssignResidualAUDRepository = securityUserContractAssignResidualAUDRepository;
        }

        public List<SecurityUserEntity> SearchSecurityUser(SecurityUserEntity seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplid = seartchContext.ApplicationId, @PRoleid = seartchContext.RoleId, @Punassigned_ind = seartchContext.UnAssignedIndex };
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public SecurityUserEntity SearchSecurityUserDetail(SecurityUserEntity seartchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplid = seartchContext.ApplicationId, @PRoleid = seartchContext.RoleId, @PUid = seartchContext.UserId, @Punassigned_ind = seartchContext.UnAssignedIndex };
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserDetailRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null ; 
        }

        public void AddSecurityUser(SecurityUserEntity newEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(newEntity, BusinessUtilities.Add);
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SecurityUserEntity UpdateSecurityUser(SecurityUserEntity updateEntity, ExceptionMessage message)
        {
            object objparams = null;
            objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }
        private object SetSaveUpdateParams(SecurityUserEntity newEntity, char v)
        {
            object objparams = new
            {
                @PApplid = newEntity.ApplicationId,
                @PRoleid = newEntity.RoleId,
                @uid = newEntity.UserId,
                @fnm = newEntity.FirstName,
                @lnm = newEntity.LastName,
                @midnm = newEntity.MiddleName,
                @Pdeptid = newEntity.DepartmentId,
                @PTermDt = newEntity.TermDate,
                @Pph = newEntity.PhonNo,
                @Pemail = newEntity.emailId,
                @sessind = newEntity.SessionId,
                @userbill = newEntity.UserBill,
                @Pmin_daily_hrs = newEntity.MinDailyHours,
                @job_title_cd = newEntity.JobTitleCode,
                @approval_limit_amt = newEntity.ApprovalLimitAmount,
                @backup_userid = newEntity.BackupUser,
                @supervisor_userid = newEntity.SupervisorUserId,
                @skill_level_cd = newEntity.SkillLevelCode,
                @sso_id = newEntity.SSOId,
                @authorized_signee_ind = newEntity.AuthorizedSigneeIndex,
                @letter_title_1 = newEntity.LetterTitle1,
                @letter_title_2 = newEntity.LetterTitle2,
                @signature_file_nm = newEntity.SignatureFileName,
                @default_signee_ind = newEntity.DefaultSigneeIndex,
                @domain_cd = newEntity.DomainId,
                @PAction = v
            };
            return objparams;
        }

        public List<SecurityUserEntity> SearchSecurityUserSupervisor(SecurityUserEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfname = searchContext.FirstName,
                @Plname = searchContext.LastName,
                @Pdeptcd = searchContext.DepartmentId == 0 ? null : searchContext.DepartmentId,
                @Pact_cd = searchContext.Active,
                @Pjob_title_cd = searchContext.JobTitleCode == 0 ? null : searchContext.JobTitleCode
            };
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserSearchRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public List<SecurityUserEntity> SearchSecurityUserAssign(SecurityUserEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PApplid = searchContext.ApplicationId, @PRoleid = searchContext.RoleId };
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserAssignRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public void AddRemoveSecurityUserAssign(List<SecurityUserEntity> lstSecurityUserEntity, ExceptionMessage message)
        {
            lstSecurityUserEntity.ForEach(securityEntity =>
            {
                object objparams = new
                {
                    @PApplid = securityEntity.ApplicationId,
                    @PRoleid = securityEntity.RoleId,
                    @PAuid = securityEntity.AssignId,
                    @PUuid = securityEntity.UnAssignId
                };
                MainViewModel<SecurityUserEntity> ModelData = _SecurityUserAssignAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            });

        }

        public void UpdateSecurityUserContract(SecurityUserEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pfrom_system_userid = searchContext.FromSystemUserId,
                @Pto_system_userid = searchContext.ToSystemUserId,
                @Pcurrent_period_only_ind = searchContext.CurrentPeriodInd
            };

            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserContractAssignAUDRepository.SaveUpdateDeleteSPData(objparams, message);
        }

        public void UpdateSecurityUserResidualContract(SecurityUserEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pfrom_system_userid = searchContext.FromSystemUserId, @Pto_system_userid = searchContext.ToSystemUserId };
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserContractAssignResidualAUDRepository.SaveUpdateDeleteSPData(objparams, message);
        }

        public void DeleteSecurityUserThroughEntity(SecurityUserEntity deleteEntity, ExceptionMessage message)
        {
            SecurityUserEntity newEntity = SearchSecurityUserDetail(new SecurityUserEntity { UserId = deleteEntity.UserId },message);
            newEntity.ApplicationId = deleteEntity.ApplicationId;
            newEntity.RoleId = deleteEntity.RoleId;
            object objparams = SetSaveUpdateParams(newEntity, BusinessUtilities.Delete);
            MainViewModel<SecurityUserEntity> ModelData = _SecurityUserAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }
    }
}
