using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
using Microsoft.AspNetCore.Http;
using WebUILayer.Utils;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class StakeHolderRelProductController : PageController<StakeHolderRelProductEntity>
    {
        private readonly IBLStakeHolderRelProduct _blStakeHolderRelProduct;
        public StakeHolderRelProductController(IBLStakeHolderRelProduct blStakeHolderRelProduct)
        {
            _blStakeHolderRelProduct = blStakeHolderRelProduct;
        }
        protected override StakeHolderRelProductEntity GetRecordDetail(StakeHolderRelProductEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<StakeHolderRelProductEntity> GridSearch(StakeHolderRelProductEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            searchContext.ApplicationId = message.UserIdentity.UserApplicationId;            
            return _blStakeHolderRelProduct.GetStakeHolderRelProductDetail(searchContext,message);
        }
    }
}
