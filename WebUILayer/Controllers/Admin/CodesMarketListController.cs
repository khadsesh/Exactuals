using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class CodesMarketListController : PageController<CodesMarketListEntity>
    {
        private readonly IBLCodesMarketList _BLLogicClass;

        public CodesMarketListController(IBLCodesMarketList blMarketList)
        {
            _BLLogicClass = blMarketList;
        }

        protected override CodesMarketListEntity GetRecordDetail(CodesMarketListEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetMarketCodeDetail(searchModel, message);
        }

        protected override List<CodesMarketListEntity> GridSearch(CodesMarketListEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetMarketCodeList(searchModel, message);
        }

        protected override CodesMarketListEntity InternalUpdateExistingDetails(CodesMarketListEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateMarketCodeDetail(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(CodesMarketListEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddMarketCodeDetail(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(CodesMarketListEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteMarketCodeDetail(deleteEntity, message);
        }
    }
}
