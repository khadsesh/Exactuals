using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ProductLocationRepository : GenericSPRepository<ProductLocationEntity, npc_sp_com_getprd_location_Result>, IProductLocationRepository
    {
        public ProductLocationRepository() : base(AdminProcNames.ProductLocationRepository)
        {
        }

        protected override List<ProductLocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_location_Result> spResult)
        {
            List<ProductLocationEntity> objProductBudgetList = new List<ProductLocationEntity>();

            objProductBudgetList = (from a in spResult
                                    select new ProductLocationEntity
                                    {
                                        PayTaxDescription = a.pay_tax_desc,
                                        DaysAtLocation = a.days_at_location,
                                        PayTaxAbbreviation = a.pay_tax_abbr,
                                        PayTaxCode = a.pay_tax_cd,
                                        DefaultStIndex = a.default_st_ind
                                    }).ToList();
            return objProductBudgetList;
        }
    }
    public class ProductLocationDetailRepository : GenericSPRepository<ProductLocationEntity, npc_sp_com_getprd_locdetail_Result>, IProductLocationDetailRepository
    {
        public ProductLocationDetailRepository() : base(AdminProcNames.ProductLocationDetailRepository)
        {
        }

        protected override List<ProductLocationEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_locdetail_Result> spResult)
        {
            List<ProductLocationEntity> objSecuirtyUserList = new List<ProductLocationEntity>();
            objSecuirtyUserList = (from a in spResult
                                   select new ProductLocationEntity
                                   {
                                       ProductId = a.product_id,
                                       PayTaxCode = a.pay_tax_cd,
                                       DaysAtLocation = a.days_at_location,
                                       PayTaxAbbreviation = a.tax_abbr,
                                       TaxArea = a.tax_area,
                                       DefaultStIndex = a.default1,
                                       Createdby = a.created_by,
                                       CreatedDate = a.created_dt,
                                       RevisedBy = a.revised_by,
                                       RevisedDate = a.revised_dt
                                   }).ToList();
            return objSecuirtyUserList;
        }

    }
    public class ProductLocationAUDRepository : GenericSPRepository<ProductLocationEntity, npc_sp_com_updprd_locdetail_Result>, IProductLocationAUDRepository
    {
        public ProductLocationAUDRepository() : base(AdminProcNames.ProductLocationAUDRepository)
        {
        }
    }
}
