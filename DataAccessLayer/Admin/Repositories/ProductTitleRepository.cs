using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ProductTitleRepository : GenericSPRepository<ProductDetail, npc_sp_com_get_product_product_title_Result>
    {
        public ProductTitleRepository() : base(AdminProcNames.ProductTitleRepository)
        {
        }
        protected override List<ProductDetail> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_get_product_product_title_Result> spResult)
        {
            List<ProductDetail> objProductDetailList = new List<ProductDetail>();
            objProductDetailList = (from a in spResult
                                    select new ProductDetail
                                    {
                                        ProductTitle = a.No_column_name1
                                    }).ToList();
            return objProductDetailList;
        }
    }
}