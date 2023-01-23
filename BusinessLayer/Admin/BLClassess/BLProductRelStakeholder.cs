using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLProductRelStakeholder : IBLProductRelStakeholder
    {
        private readonly IProductRelStakeholderRepository _ProductRelStakeholderRepo;
        public BLProductRelStakeholder(IProductRelStakeholderRepository ProductRelStakeholderRepo)
        {
            _ProductRelStakeholderRepo = ProductRelStakeholderRepo;
        }
        public List<ProductRelStakeholderEntity> GetProductRelStakeholder(ProductRelStakeholderEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pproduct_id = searchContext.ProductId
            };
            MainViewModel<ProductRelStakeholderEntity> ModelData = _ProductRelStakeholderRepo.GetSPData(objparams,message);
            return ModelData.EntityList;
        }
        
    }
}