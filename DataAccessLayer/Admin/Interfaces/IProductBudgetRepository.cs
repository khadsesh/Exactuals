using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface IProductBudgetRepository : IGenericSPRepository<ProductBudgetEntity, npc_sp_com_getprd_budgetdetail_Result> { }
    public interface IProductBudgetAUDRepository : IGenericSPRepository<ProductBudgetEntity, npc_sp_com_updprd_budgetdetail_Result> { }

}