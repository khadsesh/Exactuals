using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    public class FinancialDBLocationController : PageController<FinancialDBLocationEntity>
    {
        private readonly IBLFinancialDBLocation _BLLogicClass;

        public FinancialDBLocationController(IBLFinancialDBLocation blFinancialDBLocation)
        {
            _BLLogicClass = blFinancialDBLocation;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<FinancialDBLocationEntity> GridSearch(FinancialDBLocationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialDBLocationList(SearchContext, message);
        }

        protected override FinancialDBLocationEntity GetRecordDetail(FinancialDBLocationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialDBLocationDetail(SearchContext, message);
        }

        protected override FinancialDBLocationEntity InternalUpdateExistingDetails(FinancialDBLocationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateFinancialDBLocation(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalUpdateNewDetails(FinancialDBLocationEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddFinancialDBLocation(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(FinancialDBLocationEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteFinancialDBLocation(deleteEntity, message);
        }

    }
}
