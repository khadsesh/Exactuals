using BusinessModelEntities.Common;
using DataAccessLayer.Admin;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Common.Repositories
{
    public class ProductSearchRepository : GenericSPRepository<ProductSearchTreeModel, npc_sp_com_getprd_product_Result>, IProductSearchTreeRepository
    {
        public ProductSearchRepository() : base(AdminProcNames.ProductDetailRepository, 12)
        {
        }

        protected override List<ProductSearchTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_product_Result> spResult)
        {
            List<ProductSearchTreeModel> objProductDetailList = new List<ProductSearchTreeModel>();
            objProductDetailList = (from a in spResult
                                    select new ProductSearchTreeModel
                                    {
                                        NodeId = a.child_id.ToString(),
                                        NodeParentId = a.parent_id.ToString(),
                                        NodeDescription = a.product_title,
                                        TitleDescription = a.title_desc,
                                        NodeLevelNumber = a.sort,
                                        ExpiredIndex = a.expired_ind,
                                        MPMNumber = a.mpm_number
                                    }).ToList();
            return objProductDetailList;
        }
    }
}