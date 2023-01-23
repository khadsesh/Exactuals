using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ProductRelStakeholdernRepository : GenericSPRepository<ProductRelStakeholderEntity, npc_sp_com_getprd_RelStk_Result>, IProductRelStakeholderRepository
    {
        public ProductRelStakeholdernRepository() : base(AdminProcNames.ProductRelStakeholderRepository)
        {
        }

        protected override List<ProductRelStakeholderEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_RelStk_Result> spResult)
        {
            List<ProductRelStakeholderEntity> objProductBudgetList = new List<ProductRelStakeholderEntity>();

            objProductBudgetList = (from a in spResult
                                    select new ProductRelStakeholderEntity
                                    {
                                        StakeholderRoleId = a.stk_role_id,
                                        StakeholderName = a.stk_name,
                                        Relation = a.relation,
                                        Module = a.module,
                                        PayeeType = a.payee_type,
                                        Sort = a.sort
                                    }).ToList();
            return objProductBudgetList;
        }
    }
}