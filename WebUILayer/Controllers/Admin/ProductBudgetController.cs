using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class ProductBudgetController : PageController<ProductBudgetEntity>
    {
        private readonly IBLProductBudget _BLLogicClass;

        public ProductBudgetController(IBLProductBudget blProductBudget)
        {
            _BLLogicClass = blProductBudget;
        }

        protected override ProductBudgetEntity GetRecordDetail(ProductBudgetEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override List<ProductBudgetEntity> GridSearch(ProductBudgetEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetProductBudgetDetail(SearchContext, message);
        }
        protected override ProductBudgetEntity InternalUpdateExistingDetails(ProductBudgetEntity updatedEntity, ExceptionMessage message)
        {

            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateProductBudget(updatedEntity, message);
            return updatedEntity;
        }
    }
}
