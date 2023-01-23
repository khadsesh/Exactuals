using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ProductBudgetRepository : GenericSPRepository<ProductBudgetEntity, npc_sp_com_getprd_budgetdetail_Result>, IProductBudgetRepository
    {
        public ProductBudgetRepository() : base(AdminProcNames.ProductBudgetRepository)
        {
        }

        protected override List<ProductBudgetEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_budgetdetail_Result> spResult)
        {
           List<ProductBudgetEntity> objProductBudgetList = new List<ProductBudgetEntity>();

            objProductBudgetList = (from a in spResult
                                    select new ProductBudgetEntity
                                    {
                                        AboveLineBudgetAmount = a.above_line_budget_amt == null? 0 : a.above_line_budget_amt,
                                        BelowLineBudgetAmount = a.below_line_budget_amt == null? 0 : a.below_line_budget_amt,
                                        DefaultOverallBudgetAmount = a.default_overall_budget_amt == null? 0 : a.default_overall_budget_amt,
                                        Createdby =a.created_by,
                                        CreatedDate = a.created_dt,
                                        RevisedBy = a.revised_by,
                                        RevisedDate =a.revised_dt
                                    }).ToList();
            return objProductBudgetList;
        }     
    }

    public class ProductBudgetAUDRepository : GenericSPRepository<ProductBudgetEntity, npc_sp_com_updprd_budgetdetail_Result>, IProductBudgetAUDRepository
    {
     public ProductBudgetAUDRepository() : base(AdminProcNames.ProductBudgetAUDRepository)
        {
        }
    }
}