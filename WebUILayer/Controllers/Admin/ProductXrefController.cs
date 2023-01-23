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
    public class ProductXrefController : PageController<ProductXrefEntity>
    {
        private readonly IBLProductXref _BLLogicClass;

        public ProductXrefController(IBLProductXref blProductXref)
        {
            _BLLogicClass = blProductXref;
        }

        protected override ProductXrefEntity GetRecordDetail(ProductXrefEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
        protected override List<ProductXrefEntity> GridSearch(ProductXrefEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchProductXref(SearchContext, message);
        }
        protected override ProductXrefEntity InternalUpdateExistingDetails(ProductXrefEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateProductXref(updatedEntity, message);
            return updatedEntity;
        }
    }
}
