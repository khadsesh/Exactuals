using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class SecurityApplicationController : PageController<SecurityApplicationEntity>
    {
        private readonly IBLSecurityApplication _BLLogicClass;

        public SecurityApplicationController(IBLSecurityApplication blSecurityApplication)
        {
            _BLLogicClass = blSecurityApplication;
        }

        public IActionResult Index()
        {
            return View();
        }

        protected override List<SecurityApplicationEntity> GridSearch(SecurityApplicationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchSecurityApplication(SearchContext, message);
        }

        protected override SecurityApplicationEntity GetRecordDetail(SecurityApplicationEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.SearchSecurityApplication(SearchContext, message)[0];
        }

        protected override void InternalUpdateNewDetails(SecurityApplicationEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddSecurityApplication(newEntity, message);
        }

        protected override SecurityApplicationEntity InternalUpdateExistingDetails(SecurityApplicationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            updatedEntity = _BLLogicClass.UpdateSecurityApplication(updatedEntity, message);
            return updatedEntity;
        }

        protected override void InternalDeleteDetailsById(object Id, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteSecurityApplicationById(Id, message);

        }
    }
}
