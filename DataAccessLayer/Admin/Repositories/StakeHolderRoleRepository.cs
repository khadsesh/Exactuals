using System.Collections.Generic;
using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Linq;
using DataAccessLayer.Admin.Interfaces;

namespace DataAccessLayer.Admin.Repositories
{


    public class StakeHolderRoleRepository : GenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_stkrole_Result>, IStakeHolderRoleRepository
    {
        public StakeHolderRoleRepository() : base(AdminProcNames.StakeHolderRoleRepository)
        {

        }
        protected override List<StakeHolderRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_stkrole_Result> spResult)
        {
            List<StakeHolderRoleEntity> objStakeHolderRoleEntity = new List<StakeHolderRoleEntity>();
            objStakeHolderRoleEntity = (from a in spResult
                                        select new StakeHolderRoleEntity
                                        {
                                            SystemCode = a.system_cd,
                                            CommonCode = a.common_cd.Trim(),
                                            StakeHolderRoleId = a.stk_role_id
                                        }).ToList();
            return objStakeHolderRoleEntity;
        }

    }

    public class StakeHolderRoleAssignRepository : GenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roleassign_Result>, IStakeHolderRoleAssignRepository
    {
        public StakeHolderRoleAssignRepository() : base(AdminProcNames.StakeHolderRoleAssignRepository)
        {

        }

        protected override List<StakeHolderRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_roleassign_Result> spResult)
        {
            List<StakeHolderRoleEntity> objStakeHolderRoleAssignEntity = new List<StakeHolderRoleEntity>();
            objStakeHolderRoleAssignEntity = (from a in spResult
                                              select new StakeHolderRoleEntity
                                              {
                                                  SystemCode = a.system_cd,
                                                  CommonCode = a.common_cd,
                                                  Status = a.STATUS
                                              }).ToList();
            return objStakeHolderRoleAssignEntity;
        }
    }

    public class StakeHolderRoleAssignAUDRepository : GenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roleassign_Result>, IStakeHolderRoleAssignAUDRepository
    {
        public StakeHolderRoleAssignAUDRepository() : base(AdminProcNames.StakeHolderRoleAssignAUDRepository)
        {

        }
    }

    public class StakeHolderRoleDetailRepository : GenericSPRepository<StakeHolderRoleEntity, npc_sp_com_getstk_roledetail_Result>, IStakeHolderRoleDetailRepository
    {
        public StakeHolderRoleDetailRepository() : base(AdminProcNames.StakeHolderRoleDetailRepository)
        {

        }

        protected override List<StakeHolderRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_roledetail_Result> spResult)
        {
            List<StakeHolderRoleEntity> objStakeHolderRoleDetailEntity = new List<StakeHolderRoleEntity>();
            objStakeHolderRoleDetailEntity = (from a in spResult
                                              select new StakeHolderRoleEntity
                                              {
                                                  LogoName = a.logo_nm,
                                                  WireAbaNbr = a.wire_aba_nbr,
                                                  ContactName = a.contact_nm,
                                                  TaxAuthorityCodeDefault = a.tax_authority_cd_default,
                                                  PaymentMethodCodeDefault = a.pymt_method_cd_default,
                                                  PaymentDeliveryCodeDefault = a.pymt_delivery_cd_default,
                                                  Form1001EffectiveDate = a.form1001_eff_dt,
                                                  Form1001ExpireDate = a.form1001_exp_dt,
                                                  ForeignEntityIndicator = a.Foreign_entity_ind,
                                                  MinorIndicator = a.minor_ind,
                                                  MinorDateOfMaturity = a.minor_date_of_maturity,
                                                  RoleDescription = a.roledesc,
                                                  GuildCode = a.guild_cd,
                                                  Createdby = a.created_by,
                                                  CreatedDate = a.created_dt,
                                                  RevisedBy = a.revised_by,
                                                  RevisedDate = a.revised_dt,                                                
                                                  
                                              }).ToList();
            return objStakeHolderRoleDetailEntity;
        }
    }

    public class StakeHolderRoleDetailAUDRepository : GenericSPRepository<StakeHolderRoleEntity, npc_sp_com_updstk_roledetail_Result>, IStakeHolderRoleDetailAUDRepository
    {
        public StakeHolderRoleDetailAUDRepository():base(AdminProcNames.StakeHolderRoleDetailAUDRepository)
        {

        }
    }

}



