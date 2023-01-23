using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    public class FinancialGLSourceController : PageController<FinancialGLSourceEntity>
    {

        private readonly IBLFinancialGLSource _BLLogicClass;

        public FinancialGLSourceController(IBLFinancialGLSource blFinancialGLSource)
        {
            _BLLogicClass = blFinancialGLSource;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<FinancialGLSourceEntity> GridSearch(FinancialGLSourceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialGLSourceItem(SearchContext, message);
        }

        protected override FinancialGLSourceEntity GetRecordDetail(FinancialGLSourceEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialGLSourceDetail(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(FinancialGLSourceEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddFinancialGLSource(newEntity, message);
        }
        protected override FinancialGLSourceEntity InternalUpdateExistingDetails(FinancialGLSourceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateFinancialGLSource(updatedEntity, message);
            return updatedEntity;
        }
    }
}
