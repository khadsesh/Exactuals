using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IContractGroupSearchRepository : IGenericSPRepository<ContractGroupEntity, npc_sp_par_getset_congrpsrch_Result> { };
}
