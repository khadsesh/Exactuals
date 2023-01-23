using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;


namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class ProductLocationController : PageController<ProductLocationEntity>
    {
        private readonly IBLProductLocation _BLLogicClass;

        public ProductLocationController(IBLProductLocation blProductLocation)
        {
            _BLLogicClass = blProductLocation;
        }
        protected override List<ProductLocationEntity> GridSearch(ProductLocationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetProductLocation(SearchContext, message);
        }
        protected override ProductLocationEntity GetRecordDetail(ProductLocationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetProductLocationDetail(SearchContext, message);
        }
        protected override void InternalUpdateNewDetails(ProductLocationEntity newEntity, ExceptionMessage message)
        {
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.AddProductLocation(newEntity, message);
            }
            catch
            {
                throw;
            }
        }
        protected override ProductLocationEntity InternalUpdateExistingDetails(ProductLocationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateProductLocation(updatedEntity, message);
            return updatedEntity;
        }
        protected override void InternalDeleteDetailsById(ProductLocationEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteProductLocationThroughEntity(deleteEntity, message);
        }
    }
}
