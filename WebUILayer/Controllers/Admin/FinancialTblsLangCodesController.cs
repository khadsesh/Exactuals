using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class FinancialTblsLangCodesController : PageController<FinancialTblsLangCodesEntity>
    {
        private readonly IBLFinancialTblsLangCodes _BLLogicClass;

        public FinancialTblsLangCodesController(IBLFinancialTblsLangCodes finanlangcodes)
        {
            _BLLogicClass = finanlangcodes;
        }

        protected override List<FinancialTblsLangCodesEntity> GridSearch(FinancialTblsLangCodesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialLangCodesItem(SearchContext, message);
        }

        protected override FinancialTblsLangCodesEntity GetRecordDetail(FinancialTblsLangCodesEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialTblsLangCodeDetail(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(FinancialTblsLangCodesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteLangCodes(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(FinancialTblsLangCodesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.AddLangCodes(newEntity, message);
        }

        protected override FinancialTblsLangCodesEntity InternalUpdateExistingDetails(FinancialTblsLangCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateLangCodes(updatedEntity, message);
        }
    }
}
