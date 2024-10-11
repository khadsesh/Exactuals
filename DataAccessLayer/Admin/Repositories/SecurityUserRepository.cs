using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class SecurityUserRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_user_Result>, ISecurityUserRepository
    {
        public SecurityUserRepository() : base(AdminProcNames.SecurityUserRepository)
        {
        }

        protected override List<SecurityUserEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_user_Result> spResult)
        {
            List<SecurityUserEntity> objSecuirtyUserList = new List<SecurityUserEntity>();
            objSecuirtyUserList = (from a in spResult
                                   select new SecurityUserEntity
                                   {
                                       UserName = a.fullname,
                                       UserId = a.system_userid,
                                       Active = a.active,
                                       Department = a.common_cd,
                                       DomainId=a.domain_cd,
                                       DomainName=a.domain_name
                                   }).ToList();
            return objSecuirtyUserList;
        }
    }

    public class SecurityUserDetailRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_userdetail_Result>, ISecurityUserDetailRepository
    {
        public SecurityUserDetailRepository() : base(AdminProcNames.SecurityUserDetailRepository)
        {
        }

        protected override List<SecurityUserEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_userdetail_Result> spResult)
        {
            List<SecurityUserEntity> objSecuirtyUserList = new List<SecurityUserEntity>();
            objSecuirtyUserList = (from a in spResult
                                   select new SecurityUserEntity
                                   {
                                       UserId = a.system_userid,
                                       FirstName = a.fname,
                                       MiddleName = a.mname,
                                       LastName = a.lname,
                                       TermDate = a.termination_dt,
                                       emailId = a.email,
                                       PhonNo = a.phone,
                                       UserBill = a.user_billing_per_hour,
                                       Department = a.common_cd,
                                       MinDailyHours = a.min_daily_hours,
                                       DepartmentId = a.system_cd,
                                       JobTitleCode = a.job_title_cd,
                                       ApprovalLimitAmount = a.approval_limit_amt,
                                       BackupUser = a.backup_userid,
                                       BackupUserName = a.backup_username,
                                       SupervisorUserId = a.supervisor_id,
                                       SupervisorUserName = a.supervisor_username,
                                       SkillLevelCode = a.skill_level_cd,
                                       SSOId = a.sso_id,
                                       AuthorizedSigneeIndex = a.authorized_signee_ind,
                                       LetterTitle1 = a.letter_title_1,
                                       LetterTitle2 = a.letter_title_2,
                                       SignatureFileName = a.signature_file_nm,
                                       DefaultSigneeIndex = a.default_signee_ind,
                                       Createdby = a.created_by,
                                       CreatedDate = a.created_dt,
                                       RevisedBy = a.revised_by,
                                       RevisedDate = a.revised_dt,
                                       DomainName=a.domain_name,
                                       DomainId=a.domain_id
                                   }).ToList();
            return objSecuirtyUserList;
        }
    }

    public class SecurityUserAUDRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userdetail_Result>, ISecurityUserAUDRepository
    {
        public SecurityUserAUDRepository() : base("npc_sp_com_updsec_userdetail")
        {
        }
    }

    public class SecurityUserSearchRepository : GenericSPRepository<SecurityUserEntity, npc_sp_stg_getusr_search_Result>, ISecurityUserSearchRepository
    {
        public SecurityUserSearchRepository() : base("npc_sp_stg_getusr_search")
        {
        }
        protected override List<SecurityUserEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getusr_search_Result> spResult)
        {
            List<SecurityUserEntity> objSecuirtyUserList = new List<SecurityUserEntity>();
            objSecuirtyUserList = (from a in spResult
                                   select new SecurityUserEntity
                                   {
                                       UserId = a.system_userid,
                                       FirstName = a.fname,
                                       LastName = a.lname,
                                       DepartmentId = a.dept_cd,
                                       CommonCode = a.common_cd,
                                       Active = a.Active,
                                       BackupUser = a.backup_userid,
                                       BackupUserName = a.backuser_nm
                                   }).ToList();
            return objSecuirtyUserList;
        }
    }

    public class SecurityUserAssignRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_getsec_winuserassign_Result>, ISecurityUserAssignRepository
    {
        public SecurityUserAssignRepository() : base(AdminProcNames.SecurityUserAssignRepository)
        {

        }

        protected override List<SecurityUserEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_winuserassign_Result> spResult)
        {
            List<SecurityUserEntity> objSecuirtyUserList = new List<SecurityUserEntity>();
            objSecuirtyUserList = (from a in spResult
                                   select new SecurityUserEntity
                                   {
                                       UserName = a.username,
                                       Status = a.Status,
                                       SystemUserId = a.system_userid
                                   }).ToList();

            return objSecuirtyUserList;


        }
    }

    public class SecurityUserAssignAUDRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_winuserassign_Result>, ISecurityUserAssignAUDRepository
    {
        public SecurityUserAssignAUDRepository() : base(AdminProcNames.SecurityUserAssignAUDRepository)
        {
        }
    }

    public class SecurityUserContractAssignAUDRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userreassignlst_Result>, ISecurityUserContractAssignAUDRepository
    {
        public SecurityUserContractAssignAUDRepository() : base(AdminProcNames.SecurityUserContractAssignAUDRepository)
        {
        }
    }

    public class SecurityUserContractAssignResidualAUDRepository : GenericSPRepository<SecurityUserEntity, npc_sp_com_updsec_userreassignlst_residuals_Result>, ISecurityUserContractAssignResidualAUDRepository
    {
        public SecurityUserContractAssignResidualAUDRepository() : base(AdminProcNames.SecurityUserContractAssignResidualAUDRepository)
        {
        }
    }



}
