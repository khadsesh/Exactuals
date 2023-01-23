using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class StakeHolderRelProductRepository : GenericSPRepository<StakeHolderRelProductEntity, npc_sp_com_getstk_prodlst_Result>, IStakeHolderRelProductRepository
    {
        public StakeHolderRelProductRepository() : base(AdminProcNames.StakeHolderRelProductRepository)
        { }
        protected override List<StakeHolderRelProductEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getstk_prodlst_Result> spResult)
        {
            List<StakeHolderRelProductEntity> objStakeHolderRelProductList = new List<StakeHolderRelProductEntity>();

            objStakeHolderRelProductList = (from a in spResult
                                    select new StakeHolderRelProductEntity
                                    {
                                        ProductId = a.product_id,
                                        ProductTitle = a.product_title,
                                        Relation = a.relation,
                                        Module = a.module,
                                        ProductType = a.era_product_type_cd,
                                        PayeeType = a.payee_type,
                                        Family = a.family,
                                        Product = a.Product,
                                        Issue = a.Episode
                                    }).ToList();

            return objStakeHolderRelProductList;
        }
    }
}
