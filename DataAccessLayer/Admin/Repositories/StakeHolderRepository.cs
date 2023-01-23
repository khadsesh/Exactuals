using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{

    public class StakeHolderSearchRepository : GenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_stkhldr_Result>, IStakeHolderSearchRepository
    {
        public StakeHolderSearchRepository() : base(AdminProcNames.StakeHolderSearchRepository)
        {
        }

        protected override List<StakeHolderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_stkhldr_Result> spResult)
        {

            List<StakeHolderEntity> objStakeHolderList = new List<StakeHolderEntity>();
            objStakeHolderList = (from a in spResult
                                  select new StakeHolderEntity
                                  {
                                      CommonCode = a.common_cd,
                                      EmailAddress = a.email_addr,
                                      EmailId = a.Email_id,
                                      EmplClass = a.empl_class,
                                      EmplClassId = a.empl_id,
                                      EmplRecord = a.empl_rcd,
                                      Name = a.Name,
                                      NameId = a.name_id,
                                      Role = a.Role,
                                      NewFlag = a.New_Flag,
                                      SapVendorId = a.sap_vendorId,
                                      SSN = a.SSN,
                                      StakeHolderId = a.stk_id,
                                      StakeHolderRoleCode = a.stk_role_cd,
                                      StakeHolderRoleId = a.stk_role_id,
                                      StatementDeliveryMethodCode = a.stmt_delivery_method_cd,
                                      Talent = a.Talent,
                                      TalentNameId = a.Talent_name_id,
                                      TaxId = a.taxid,
                                      VendorId = a.vendor_id,
                                      PaymentDeliveryCodeDefault = a.pymt_delivery_cd_default,
                                      PaymentMethodCodeDefault = a.pymt_method_cd_default,
                                      WireAbaNumber = a.wire_aba_nbr,
                                      Company = a.company,
                                      StakeholderAddressId = a.addr_id,
                                      AddressLine1 = a.addr_line1,
                                      AddressLine2 = a.addr_line2,
                                      AddressLine3 = a.addr_line3,
                                  }).ToList();
            return objStakeHolderList;
        }
    }

    public class StakeHolderDetailRepository : GenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_hldrdetail_Result>, IStakeHolderDetailRepository
    {
        public StakeHolderDetailRepository() : base(AdminProcNames.StakeHolderDetailRepository)
        {
        }

        protected override List<StakeHolderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_hldrdetail_Result> spResult)
        {
            List<StakeHolderEntity> objStakeHolderList = new List<StakeHolderEntity>();
            objStakeHolderList = (from a in spResult
                                  select new StakeHolderEntity
                                  {
                                      CommonCode = a.common_cd,
                                      StakeHolderId = a.stk_id,
                                      StatementDeliveryMethodCode = a.stmt_delivery_method_cd,
                                      TaxId = a.taxid,
                                      CorporateIndicator = a.corporate_ind,
                                      FirstName = a.first_nm,
                                      LastName = a.last_nm,
                                      MiddleName = a.middle_nm,
                                      DateOfDeath = a.date_of_death,
                                      TaxIdTypeCode = a.taxid_type_cd,
                                      CorporateName = a.corporate_nm,
                                      Createdby = a.created_by,
                                      CreatedDate = a.created_dt,
                                      RevisedBy = a.revised_by,
                                      RevisedDate = a.revised_dt,
                                      SapVendorId = a.sap_vendor_id,
                                      ForeignEntity = a.foreign_entity,
                                      NonCalifCorp = a.non_calif_corp,
                                      StatementDeliveryMethod = a.StmtDeliveryMethod,
                                      EmplStatus = a.EmplStatus
                                  }).ToList();
            return objStakeHolderList;
        }
    }

    public class StakeHolderVendorRepository : GenericSPRepository<StakeHolderEntity, npc_sp_com_getstk_vendorid_Result>, IStakeHolderVendorRepository
    {
        public StakeHolderVendorRepository() : base(AdminProcNames.StakeHolderVendorRepository)
        {

        }

        protected override List<StakeHolderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_vendorid_Result> spResult)
        {
            List<StakeHolderEntity> objStakeHolderVendorList = new List<StakeHolderEntity>();
            objStakeHolderVendorList = (from a in spResult
                                        select new StakeHolderEntity
                                        {
                                            CorporationName = a.Corp_Name,
                                            TaxId = a.TaxID,
                                            TalentName = a.Talent_Name,
                                            SSN = a.SSN,
                                            EmplClass = a.empl_class,
                                            EmplClassId = a.empl_id,
                                            VendorId = a.vendor_id,
                                            EmplRecord = a.empl_rcd,
                                            StakeHolderId = a.stk_id,
                                            RelatedStakeHolderId = a.related_stk_id,
                                            NewFlag = a.New_Flag,
                                            LegacyId = a.legacy_id

                                        }).ToList();
            return objStakeHolderVendorList;
        }
    }

    public class StakeHolderDetailAUDRepository : GenericSPRepository<StakeHolderEntity, npc_sp_com_updstk_hldrdetail_Result>, IStakeHolderDetailAUDRepository
    {
        public StakeHolderDetailAUDRepository() : base(AdminProcNames.StakeHolderDetailAUDRepository)
        {

        }
        protected override List<StakeHolderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_updstk_hldrdetail_Result> spResult)
        {
            message.PrimaryKey = spResult.ToList().Count > 0 ? spResult.ToList()[0].No_column_name2 : 0;
            return new List<StakeHolderEntity>();
        }
    }
    public class StakeHolderAddressRepository : GenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getstk_commondetail_Result>, IStakeholderAddressRepository
    {
        public StakeHolderAddressRepository() : base(AdminProcNames.StakeHolderAddressRepository)
        {

        }

        protected override List<StakeHolderCommonDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_commondetail_Result> spResult)
        {
            List<StakeHolderCommonDetailEntity> objStakeHolderVendorList = new List<StakeHolderCommonDetailEntity>();

            objStakeHolderVendorList = (from a in spResult
                                        select new StakeHolderCommonDetailEntity
                                        {
                                            defaultAdd = Convert.ToBoolean(a.default_ind),
                                            stkRoleId = a.stk_role_id,
                                            stkRoleCd = a.stk_role_cd,
                                            addrId = a.addr_id,
                                            address = a.Address,
                                            addrType = a.AddrType
                                        }).ToList();
            return objStakeHolderVendorList;
        }
    }
    public class StakeHolderAddressDetailRepository : GenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getstk_addrdetail_Result>, IStakeholderAddressDetailRepository
    {
        public StakeHolderAddressDetailRepository() : base(AdminProcNames.StakeHolderAddressDetailRepository)
        {

        }

        protected override List<StakeHolderCommonDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_addrdetail_Result> spResult)
        {
            List<StakeHolderCommonDetailEntity> objStakeHolderVendorList = new List<StakeHolderCommonDetailEntity>();
            objStakeHolderVendorList = (from a in spResult
                                        select new StakeHolderCommonDetailEntity
                                        {
                                            defaultInd = a.default_ind,
                                            addrId = a.addr_id,
                                            domesticInd = a.domestic_ind,
                                            systemCd = a.system_cd,
                                            commonCd = a.common_cd,
                                            addr1 = a.addr1,
                                            addr2 = a.addr2,
                                            addr3 = a.addr3,
                                            addr4 = a.addr4,
                                            city = a.city,
                                            domesticStateCd = a.domestic_state_cd,
                                            foreignState = a.foreign_state,
                                            zip = a.zip,
                                            country = a.country,
                                            Createdby = a.created_by,
                                            CreatedDate = a.created_dt,
                                            RevisedBy = a.revised_by,
                                            RevisedDate = a.revised_dt
                                        }).ToList();
            return objStakeHolderVendorList;
        }
    }
    public class StakeholderAddressDetailAUDRepository : GenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_updstk_addrdetail_Result>, IStakeholderAddressDetailAUDRepository
    {
        public StakeholderAddressDetailAUDRepository() : base(AdminProcNames.StakeholderAddressDetailAUDRepository)
        {

        }
    }

    public class StakeHolderPhoneDetailRepository : GenericSPRepository<StakeholderPhoneEntity, npc_sp_com_getstk_phonedetail_Result>, IStakeholderPhoneDetailRepository
    {
        public StakeHolderPhoneDetailRepository() : base(AdminProcNames.StakeholderPhoneDetailRepository)
        {

        }

        protected override List<StakeholderPhoneEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_phonedetail_Result> spResult)
        {
            List<StakeholderPhoneEntity> objStakeHolderPhoneList = new List<StakeholderPhoneEntity>();
            objStakeHolderPhoneList = (from a in spResult
                                       select new StakeholderPhoneEntity
                                       {
                                           PhoneId = a.phone_id,
                                           DomesticPhoneNumber = a.domestic_ind ? a.phone_nbr.Trim() : null,
                                           ForeignPhoneNumber = a.domestic_ind ? null : a.phone_nbr.Trim(),
                                           PhoneType = a.common_cd,
                                           DomesticIndicator = a.domestic_ind,
                                           Createdby = a.created_by,
                                           CreatedDate = a.created_dt,
                                           RevisedBy = a.revised_by,
                                           RevisedDate = a.revised_dt
                                       }).ToList();
            return objStakeHolderPhoneList;
        }
    }
    public class StakeholderPhoneDetailAUDRepository : GenericSPRepository<StakeholderPhoneEntity, npc_sp_com_updstk_phonedetail_Result>, IStakeholderPhoneDetailAUDRepository
    {
        public StakeholderPhoneDetailAUDRepository() : base(AdminProcNames.StakeholderPhoneDetailAUDRepository)
        {

        }
    }



    public class StakeHolderCommonDetailRepository : GenericSPRepository<StakeholderPhoneEntity, npc_sp_com_getstk_commondetail_Result>, IStakeholderCommonDetailRepository
    {
        public StakeHolderCommonDetailRepository() : base(AdminProcNames.StakeHolderCommonDetailRepository)
        {

        }

        protected override List<StakeholderPhoneEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_commondetail_Result> spResult)
        {
            List<StakeholderPhoneEntity> objStakeHolderVendorList = new List<StakeholderPhoneEntity>();
            objStakeHolderVendorList = (from a in spResult
                                        select new StakeholderPhoneEntity
                                        {

                                            DefaultIndicator = Convert.ToBoolean(a.default_ind),
                                            StakeholderId = a.stk_role_id,
                                            StakeholderRoleDes = a.stk_role_cd,
                                            PhoneId = a.phone_id,
                                            DomesticPhoneNumber = a.phone_nbr,
                                            PhoneType = a.PhoneType
                                        }).ToList();
            return objStakeHolderVendorList;
        }
    }

    public class StakeholderEmailRepository : GenericSPRepository<StakeHolderEmailEntity, npc_sp_com_getstk_commondetail_Result>, IStakeholderEmailRepository
    {
        public StakeholderEmailRepository() : base(AdminProcNames.StakeHolderCommonDetailRepository)
        {

        }

        protected override List<StakeHolderEmailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_commondetail_Result> spResult)
        {
            List<StakeHolderEmailEntity> objStakeHolderEmailList = new List<StakeHolderEmailEntity>();
            objStakeHolderEmailList = (from a in spResult
                                       select new StakeHolderEmailEntity
                                       {
                                           StakeholderId = a.stk_role_id,
                                           DefaultIndicator = Convert.ToBoolean(a.default_ind),
                                           EmailAddress = a.email_addr,
                                           EmailId = a.email_id,
                                           EmailType = a.emailtype,
                                           StakeholderRoleCode = a.stk_role_cd
                                       }).ToList();
            return objStakeHolderEmailList;
        }
    }

    public class StakeholderEmailDetailRepository : GenericSPRepository<StakeHolderEmailEntity, npc_sp_com_getstk_emaildetail_Result>, IStakeholderEmailDetailRepository
    {
        public StakeholderEmailDetailRepository() : base(AdminProcNames.StakeholderEmailDetailRepository)
        {

        }

        protected override List<StakeHolderEmailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_emaildetail_Result> spResult)
        {
            List<StakeHolderEmailEntity> objStakeHolderEmailList = new List<StakeHolderEmailEntity>();
            objStakeHolderEmailList = (from a in spResult
                                       select new StakeHolderEmailEntity
                                       {
                                           EmailAddress = a.email_addr,
                                           EmailId = a.email_id,
                                           SystemCode = a.system_cd,
                                           Createdby = a.created_by,
                                           CreatedDate = a.created_dt,
                                           RevisedBy = a.revised_by,
                                           RevisedDate = a.revised_dt
                                       }).ToList();
            return objStakeHolderEmailList;
        }
    }

    public class StakeholderEmailDetailAUDRepository : GenericSPRepository<StakeHolderEmailEntity, npc_sp_com_updstk_emaildetail_Result>, IStakeholderEmailDetailAUDRepository
    {
        public StakeholderEmailDetailAUDRepository() : base(AdminProcNames.StakeholderEmailAUDRepository)
        {

        }
    }

    public class StakeholderAddressListRepository : GenericSPRepository<StakeHolderCommonDetailEntity, npc_sp_com_getfly_stkaddrlst_Result>, IStakeholderAddressListRepository
    {
        public StakeholderAddressListRepository() : base(AdminProcNames.StakeHolderAddressListRepository)
        {

        }

        protected override List<StakeHolderCommonDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getfly_stkaddrlst_Result> spResult)
        {
            List<StakeHolderCommonDetailEntity> objStakeHolderAddList = new List<StakeHolderCommonDetailEntity>();

            objStakeHolderAddList = (from a in spResult
                                        select new StakeHolderCommonDetailEntity
                                        {
                                            defaultAdd = Convert.ToBoolean(a.default_ind),                                            
                                            addrId = a.addr_id,
                                            address = a.Address,
                                            addrType = a.AddrType,
                                            addr1 = a.addr_line1,
                                            addr2 =a.addr_line2,
                                            addr3 =a.addr_line3                                            
                                        }).ToList();
            return objStakeHolderAddList;
        }
    }
}


