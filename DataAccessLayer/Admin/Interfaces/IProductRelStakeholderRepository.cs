using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IProductRelStakeholderRepository : IGenericSPRepository<ProductRelStakeholderEntity, npc_sp_com_getprd_RelStk_Result> { }
}