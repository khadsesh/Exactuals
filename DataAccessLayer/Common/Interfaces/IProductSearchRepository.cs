using BusinessModelEntities.Common;
using DataAccessLayer.Admin.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IProductSearchTreeRepository : IGenericSPRepository<ProductSearchTreeModel, npc_sp_com_getprd_productsel_Result> { }
}