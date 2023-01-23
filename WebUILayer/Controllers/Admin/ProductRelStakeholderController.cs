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
    public class ProductRelStakeholderController : PageController<ProductRelStakeholderEntity>
    {
        private readonly IBLProductRelStakeholder _BLLogicClass;

        public ProductRelStakeholderController(IBLProductRelStakeholder blProductRelStakeholder)
        {
            _BLLogicClass = blProductRelStakeholder;
        }
        protected override List<ProductRelStakeholderEntity> GridSearch(ProductRelStakeholderEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetProductRelStakeholder(SearchContext,message);
        }
        protected override ProductRelStakeholderEntity GetRecordDetail(ProductRelStakeholderEntity SearchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}