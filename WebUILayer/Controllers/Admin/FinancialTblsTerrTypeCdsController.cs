using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Admin
{
    [Route("api/[controller]")]
    public class FinancialTblsTerrTypeCdsController : PageController<FinancialTblsTerrTypeCdsEntity>
    {
        private readonly IBLFinancialTblsTerrTypeCds _BLLogicClass;

        public FinancialTblsTerrTypeCdsController(IBLFinancialTblsTerrTypeCds finanterrtypecds)
        {
            _BLLogicClass = finanterrtypecds;
        }

        protected override List<FinancialTblsTerrTypeCdsEntity> GridSearch(FinancialTblsTerrTypeCdsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialTerrTypeCdsItem(SearchContext, message);
        }

        protected override FinancialTblsTerrTypeCdsEntity GetRecordDetail(FinancialTblsTerrTypeCdsEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialTerrTypeCdsDetail(SearchContext, message);
        }

        protected override void InternalDeleteDetailsById(FinancialTblsTerrTypeCdsEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteTerrTypeCd(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(FinancialTblsTerrTypeCdsEntity newEntity, ExceptionMessage message)
        {

            SetUserIdentity(message);
            _BLLogicClass.AddTerrTypeCd(newEntity, message);
        }
        
        protected override FinancialTblsTerrTypeCdsEntity InternalUpdateExistingDetails(FinancialTblsTerrTypeCdsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateTerrTypeCd(updatedEntity, message);
        }
    }
}
