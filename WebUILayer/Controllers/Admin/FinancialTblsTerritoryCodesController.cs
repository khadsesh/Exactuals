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
    public class FinancialTblsTerritoryCodesController : PageController<FinancialTblsTerritoryCodesEntity>
    {
        private readonly IBLFinancialTblsTerritoryCodes _BLLogicClass;

        public FinancialTblsTerritoryCodesController(IBLFinancialTblsTerritoryCodes blFinancialTblsTerritoryCodes)
        {
            _BLLogicClass = blFinancialTblsTerritoryCodes;
        }

        protected override FinancialTblsTerritoryCodesEntity GetRecordDetail(FinancialTblsTerritoryCodesEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetFinancialTblsTerritoryDetail(searchModel, message);
        }

        protected override List<FinancialTblsTerritoryCodesEntity> GridSearch(FinancialTblsTerritoryCodesEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override FinancialTblsTerritoryCodesEntity InternalUpdateExistingDetails(FinancialTblsTerritoryCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.UpdateFinancialTblsTerritoryDetail(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(FinancialTblsTerritoryCodesEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.DeleteTerritoryCodes(deleteEntity, message);
        }

        protected override void InternalUpdateNewDetails(FinancialTblsTerritoryCodesEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.SaveFinancialTblsTerritoryDetail(newEntity, message);
        }
        

        [HttpPost("[action]")]
        public JsonResult CopyMoveTerritoryCodes([FromBody]FinancialTblsTerritoryCodesEntity Entity)
        {
            ExceptionMessage message = new ExceptionMessage("EnterFinancialTblsTerritoryCodesController.CopyMoveTerritoryCodes");
            try
            {
                SetUserIdentity(message);
                _BLLogicClass.CopyMoveTerritoryCodes(Entity, message);
                if (message.Status)
                {
                    if (message.UserMessages.Count == 0)
                        message.LastUserMessage = "Record Created Successfully.";
                }
            }
            catch (Exception ex)
            {
                message.Fail();
                message.LastMessage = "Copy move Failed " + ex.Message;
                if (message.UserMessages.Count == 0)
                    message.LastUserMessage = GenericSessionErrorMsg;
                Log(ex);
            }
            return Json(message);
        }



    }
}
