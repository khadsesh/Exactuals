using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IStakeHolderRelProductRepository : IGenericSPRepository<StakeHolderRelProductEntity, npc_sp_com_getstk_prodlst_Result> { }
   
}
