using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    #region Pymt Holds
    public interface ISetupTalentLookupPymtHoldsListRepository : IGenericSPRepository<SetupTalentLookupPymtHoldsEntity, npc_sp_res_gettal_lookup_pymthld_lst_Result> { }
    public interface ISetupTalentLookupPymtHoldsHeaderRepository : IGenericSPRepository<SetupTalentLookupPymtHoldsEntity, npc_sp_res_gettal_lookup_pymthld_lsthdr_Result> { }
    #endregion

    #region Product List
    public interface ISetupTalentLookupProductListRepository : IGenericSPRepository<SetupTalentLookupProductListEntity, npc_sp_res_gettal_lookup_prod_talent_lst_Result> { }
    #endregion

    #region Product List Payee Update
    public interface ISetupTalentLookupProductPayeeListRepository : IGenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_gettalent_payeelst_Result> { }
    public interface ISetupTalentLookupProductPayeeDetailRepository : IGenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_gettal_payeelst_lookup_sel_Result> { }
    public interface ISetupTalentLookupProductPayeeAddRepository : IGenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_updtal_lookup_payeedetailadd_net_Result> { }
    public interface ISetupTalentLookupProductPayeeUpdateRepository : IGenericSPRepository<SetupTalentLookupProductListPayeeEntity, npc_sp_res_updtal_lookup_payeedetail_net_Result> { }    
    #endregion
}