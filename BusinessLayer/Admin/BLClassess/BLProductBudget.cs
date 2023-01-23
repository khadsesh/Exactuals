using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLProductBudget : IBLProductBudget
    {
        private readonly IProductBudgetRepository _ProductBudgetRepo;
        private readonly IProductBudgetAUDRepository _ProductBudgetAudRepo;
        public BLProductBudget(IProductBudgetRepository ProductBudgetRepo, IProductBudgetAUDRepository ProductBudgetAUDRepo)
        {
            _ProductBudgetRepo = ProductBudgetRepo;
            _ProductBudgetAudRepo = ProductBudgetAUDRepo;
        }
        public List<ProductBudgetEntity> GetProductBudgetDetail(ProductBudgetEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pprdid = searchContext.ProductId,
            };
            MainViewModel<ProductBudgetEntity> ModelData = _ProductBudgetRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }
        public ProductBudgetEntity UpdateProductBudget(ProductBudgetEntity updateEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pprdid = updateEntity.ProductId,
                @Paboveline = updateEntity.AboveLineBudgetAmount == null ? 0 : updateEntity.AboveLineBudgetAmount,
                @Pbelowline = updateEntity.BelowLineBudgetAmount == null ? 0 : updateEntity.BelowLineBudgetAmount
            };
            MainViewModel<ProductBudgetEntity> ModelData = _ProductBudgetAudRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }
    }
}