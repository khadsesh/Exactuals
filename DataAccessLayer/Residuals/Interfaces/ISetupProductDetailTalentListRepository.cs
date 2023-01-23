using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Residuals.DBEntities;

namespace DataAccessLayer.Residuals.Interfaces
{
    public interface ISetupProductTalentListRepository : IGenericSPRepository<SetupProductTalentEntity, npc_sp_res_get_product_talent_list_Result> { }
    public interface ISetupProductTalentWorkingTableRepository : IGenericSPRepository<SetupProductTalentEntity, npc_sp_res_get_product_talent_list_working_table_Result> { }
    public interface ISetupProductTalentPayeeDetailRepository : IGenericSPRepository<SetupProductTalentPayeeDetailEntity, npc_sp_res_get_talent_payee_looup_using_empl_id_Result> { }
    public interface ISetupProductTalentFieldDisplayRepository : IGenericSPRepository<SetupProductTaletFieldDisplayEntity, npc_sp_res_getset_taldetailfielddisplay_All_Result> { }
    public interface ISetupProductTalentWorkingTableUpdateRepository : IGenericSPRepository<SetupProductTalentEntity, npc_sp_res_upd_product_talent_list_working_table_Result> { }
    public interface ISetupProductTalentWorkingTableDeleteRepository : IGenericSPRepository<SetupProductTalentEntity, npc_sp_res_updset_product_talent_list_working_table_Result> { }
    public interface ISetupProductTalentContractListRepository : IGenericSPRepository<SetupProductTalentContractListEntity, npc_sp_res_getset_taldetailcontractlst_Result> { }
    
}
