using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Common.Repositories
{
    public class SharedServicesRepository : GenericSPRepository<DateValidationEntity, npc_sp_par_validate_dayid_Result>, ISharedServicesRepository
    {
        public SharedServicesRepository() : base(CommonProcNames.DateValidation) { }
        protected override List<DateValidationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_validate_dayid_Result> spResult)
        {
            List<DateValidationEntity> objResultList = new List<DateValidationEntity>();
            objResultList = (from a in spResult select new DateValidationEntity { IsValidDate = a.No_column_name1 }).ToList();
            return objResultList;
        }
    }

    public class ContractGroupHeaderRepository : GenericSPRepository<ContractGroupHeaderEntity, npc_sp_par_getcont_header_Result>, IContractGroupHeaderRepository
    {
        public ContractGroupHeaderRepository() : base(CommonProcNames.ContractGroupHeader) { }
        protected override List<ContractGroupHeaderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getcont_header_Result> spResult)
        {
            List<ContractGroupHeaderEntity> objResultList = new List<ContractGroupHeaderEntity>();
            objResultList = (from a in spResult
                             select new ContractGroupHeaderEntity
                             {
                                 ParJobCategoryDesc = a.part_job_categ_desc,
                                 ParDeptCode = a.part_dept_cd,
                                 ContractType = a.contract_type,
                                 ParticipantName = a.participant_nm,
                                 ObligationNumber = a.oblig_nbr,
                                 ContractNumber = a.contract_nbr,
                                 NumberOfBreakevens = a.nbr_of_breakevens,
                                 EffectiveDate = a.eff_dt,
                                 ParStakeRoleId = a.participant_stk_role_id,
                                 ExhibitType = a.exhibit_type,
                                 ContractGroupDescription = a.contract_group_desc,
                                 StmtDescription = a.stmt_desc,
                                 ConversionPeriodEnding = a.conversion_period_ending,
                                 ParisConversionDate = a.paris_conversion_date,
                                 PropertyTitleOverride = a.property_title_override,
                                 ExhibitStmtDescription = a.exhibit_stmt_desc,
                                 ObligationExistIndicator = a.obligation_exist_ind,
                                 MultiProductIndicator = a.multi_product_ind,
                                 OTSIndicator = a.OTS_ind,
                                 ParGroupTypeDescr = a.part_group_type_desc,
                                 ToTransmitIndicator = a.ToTransmit
                             }).ToList();
            return objResultList;
        }
    }

    public class UserDetailRepository : GenericSPRepository<UserDetailEntity, npc_sp_com_getset_currentuser_Result>, IUserDetailRepository
    {
        public UserDetailRepository() : base(CommonProcNames.GetUserDetail) { }
        protected override List<UserDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getset_currentuser_Result> spResult)
        {
            List<UserDetailEntity> objResultList = new List<UserDetailEntity>();
            objResultList = (from a in spResult
                             select new UserDetailEntity
                             {
                                 DepartmentDesc = a.dept_desc,
                                 JobTitle = a.job_title,
                                 UserId = a.curr_user,
                                 UserName = a.cur_user_name,
                                 Lastname = a.lname,
                                 Firesname = a.fname,
                                 Middlename = a.mname
                             }).ToList();
            return objResultList;
        }
    }

    public class ParticipantPDFRepository : GenericSPRepository<ParticipantPDFEntity, npc_sp_par_get_payee_package_details_Result>, IParticipantPDFRepository
    {
        public ParticipantPDFRepository() : base(CommonProcNames.ParticipantPDF)
        {
        }

        protected override List<ParticipantPDFEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_payee_package_details_Result> spResult)
        {
            return (from a in spResult
                    select new ParticipantPDFEntity
                    {
                        ESDDeliveryRequestId = a.esd_delivery_request_id,
                        PayeeId = a.payee_id,
                        PayeeName = a.PayeeName,
                        FinalPackageFileName = a.finalPackageFileName
                    }).ToList();
        }
    }

    public class BatchProcessErrorLogRepository : GenericSPRepository<BatchErrorLogEntity, npc_sp_com_log_BatchProcessError_Result>, IBatchProcessErrorLogRepository
    {
        public BatchProcessErrorLogRepository() : base(CommonProcNames.BatchProcessErrorLog) { }
    }

    public class GuildUserDetailRepository : GenericSPRepository<UserDetailEntity, npc_sp_res_getset_prodcontractguild_user_Result>, IGuildUserDetailRepository
    {
        public GuildUserDetailRepository() : base(CommonProcNames.GuildUserDetail)
        {
        }
        protected override List<UserDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodcontractguild_user_Result> spResult)
        {
            return (from a in spResult
                    select new UserDetailEntity
                    {
                        DepartmentDesc = a.dept_desc,
                        JobTitle = a.job_title,
                        UserId = a.curr_user,
                        UserName = a.cur_user_name,
                        Lastname = a.lname,
                        Firesname = a.fname,
                        Middlename = a.mname
                    }).ToList();
        }
    }

    public class ProductInfoRepository : GenericSPRepository<ProductInfoEntity, npc_sp_res_getTV_getproductid_Result>, IProductInfoRepository
    {
        public ProductInfoRepository() : base(CommonProcNames.ProductInfo)
        {
        }
        protected override List<ProductInfoEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getTV_getproductid_Result> spResult)
        {
            return (from a in spResult
                    select new ProductInfoEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title
                    }).ToList();
        }
    }

    public class CheckScreenAccessRepository : GenericSPRepository<CheckScreenAccessEntity, npc_sp_res_chk_screen_access_Result>, ICheckScreenAccessRepository
    {
        public CheckScreenAccessRepository() : base(CommonProcNames.CheckScreenAccess, 2)
        {
        }
    }
    public class TerritorySearchRepository : GenericSPRepository<FinancialTblsTerritoryCodesEntity, npc_sp_res_getflyoff_tempterrlst_Result>, ITerritorySearchRepository
    {
        public TerritorySearchRepository() : base(CommonProcNames.TerritorySearchRes)
        {
        }
        protected override List<FinancialTblsTerritoryCodesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getflyoff_tempterrlst_Result> spResult)
        {
            List<FinancialTblsTerritoryCodesEntity> lstFinancialTblsTerritoryCodesEntity = new List<FinancialTblsTerritoryCodesEntity>();
            lstFinancialTblsTerritoryCodesEntity = (from a in spResult
                                                    select new FinancialTblsTerritoryCodesEntity
                                                    {
                                                        TerritoryCode = a.terr_cd,
                                                        ShortName = a.short_nm,
                                                        TerritoryId = a.ID,
                                                        TerritoryParentId = a.ID2,
                                                        LanguageCode = a.lang_cd,
                                                        TerritoryTypeCode = a.terr_type_cd,
                                                        RootTerritory = a.root_terr,
                                                        TerritoryName = a.terr_nm,
                                                        LevelNo = a.level_no,

                                                    }).ToList();
            return lstFinancialTblsTerritoryCodesEntity;
        }
    }

    public class ProductLowestLevelDetailRepository : GenericSPRepository<ProductLowestLevelEntity, npc_sp_res_getset_prodchecklowestlevel_Result>, IProductLowestLevelDetailRepository
    {
        public ProductLowestLevelDetailRepository() : base(CommonProcNames.CheckProductLowestLevelDetail)
        {
        }
        protected override List<ProductLowestLevelEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_getset_prodchecklowestlevel_Result> spResult)
        {
            return (from a in spResult
                    select new ProductLowestLevelEntity
                    {
                        LowestLevelIndicator = a.lowest_level_ind
                    }).ToList();
        }
    }
}
