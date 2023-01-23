using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Residuals.DBEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Residuals.Repositories
{
    #region Pymt Holds
    public class SetupTalentLookupPymtHoldsListRepository : GenericSPRepository<SetupTalentLookupPymtHoldsEntity, npc_sp_res_gettal_lookup_pymthld_lst_Result>, ISetupTalentLookupPymtHoldsListRepository
    {
        public SetupTalentLookupPymtHoldsListRepository() : base(ResProcNames.SetupTalentLookupPymtHoldsList)
        {
        }
        protected override List<SetupTalentLookupPymtHoldsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_lookup_pymthld_lst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupPymtHoldsEntity
                    {
                        RelatedStakeholderId = a.related_stk_id,
                        LoanOutBeneficaiary = a.loan_out_benef,
                        TaxNo = a.No_column_name1,
                        HoldPayment = a.hold_payment,
                        Corporation = a.Corporation,
                        Beneficiary = a.Beneficiary,
                        EmpId = a.emp_id,
                        Company = a.Company,
                        CastList = a.cast_list,
                        PaymentsHeld = a.Payments_held,
                        ColorIndicator = a.color_ind
                    }).ToList();
        }
    }

    public class SetupTalentLookupPymtHoldsHeaderRepository : GenericSPRepository<SetupTalentLookupPymtHoldsEntity, npc_sp_res_gettal_lookup_pymthld_lsthdr_Result>, ISetupTalentLookupPymtHoldsHeaderRepository
    {
        public SetupTalentLookupPymtHoldsHeaderRepository() : base(ResProcNames.SetupTalentLookupPymtHoldsHeader)
        {
        }
        protected override List<SetupTalentLookupPymtHoldsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_lookup_pymthld_lsthdr_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupPymtHoldsEntity
                    {
                        StakeholderId = a.stk_id,
                        StakeholderName = a.stk_name,
                        TaxType = a.tax_type,
                        TaxId = a.taxid,
                        DateOfDeath = a.No_column_name1
                    }).ToList();
        }
    }
    #endregion

    #region Product List
    public class SetupTalentLookupProductListRepository : GenericSPRepository<SetupTalentLookupProductListEntity, npc_sp_res_gettal_lookup_prod_talent_lst_Result>, ISetupTalentLookupProductListRepository
    {
        public SetupTalentLookupProductListRepository() : base(ResProcNames.SetupTalentLookupProductList)
        {
        }
        protected override List<SetupTalentLookupProductListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_lookup_prod_talent_lst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupProductListEntity
                    {
                        ProductId = a.product_id,
                        ProductTitle = a.product_title,
                        Relation = a.relation,
                        ProductTypecode = a.era_product_Type_cd,
                        PayeeType = a.Payee_type,
                        PicNbr = a.picnbr,
                        RssProdNo = a.rssprodno,
                        RssTitleId = a.rsstitleid
                    }).ToList();
        }
    }
    #endregion

    #region Product List Payee Update
    public class SetupTalentLookupProductPayeeListRepository : GenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_gettalent_payeelst_Result>, ISetupTalentLookupProductPayeeListRepository
    {
        public SetupTalentLookupProductPayeeListRepository() : base(ResProcNames.SetupTalentLookupProductPayeeList)
        {
        }
        protected override List<SetupTalentLookupProductListPayeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettalent_payeelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupProductListPayeeEntity
                    {
                        FullName = a.full_name,
                        TaxId = a.taxid,
                        StakeholderRoleId = a.stk_role_id,
                        PayeeId = a.payee_id,
                        PayeeString = a.payee_str
                    }).ToList();
        }
    }

    public class SetupTalentLookupProductPayeeDetailRepository : GenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_gettal_payeelst_lookup_sel_Result>, ISetupTalentLookupProductPayeeDetailRepository
    {
        public SetupTalentLookupProductPayeeDetailRepository() : base(ResProcNames.SetupTalentLookupProductDetail)
        {
        }
        protected override List<SetupTalentLookupProductListPayeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_gettal_payeelst_lookup_sel_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupProductListPayeeEntity
                    {
                        TalentName = a.talent_name,
                        AllocationPercent = a.alloc_pct,
                        PercentIndicator = a.pct_different_ind
                    }).ToList();
        }
    }

    public class SetupTalentLookupProductPayeeAddRepository : GenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_updtal_lookup_payeedetailadd_net_Result>, ISetupTalentLookupProductPayeeAddRepository
    {
        public SetupTalentLookupProductPayeeAddRepository() : base(ResProcNames.SetupTalentLookupProductAdd)
        {
        }
        protected override List<SetupTalentLookupProductListPayeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updtal_lookup_payeedetailadd_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupProductListPayeeEntity
                    {
                        ProductTitle = a.product_title,
                        GuildName = a.sname,
                        ErrorStatus = a.error_status
                    }).ToList();
        }
    }

    public class SetupTalentLookupProductPayeeUpdateRepository : GenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_updtal_lookup_payeedetail_net_Result>, ISetupTalentLookupProductPayeeUpdateRepository
    {
        public SetupTalentLookupProductPayeeUpdateRepository() : base(ResProcNames.SetupTalentLookupProductUpdate)
        {
        }
        protected override List<SetupTalentLookupProductListPayeeEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_res_updtal_lookup_payeedetail_net_Result> spResult)
        {
            return (from a in spResult
                    select new SetupTalentLookupProductListPayeeEntity
                    {
                        ProductTitle = a.product_title,
                        ErrorStatus = a.error_status
                    }).ToList();
        }
    }
    #endregion
}
