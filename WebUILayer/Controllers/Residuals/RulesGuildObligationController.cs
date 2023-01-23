using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using Microsoft.AspNetCore.Hosting;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class RulesGuildObligationContractHierController : TreePageController<RulesGuildObligationContractHierTreeModel, RulesGuildObligationContractHierEntity>
    {
        private readonly IBLRulesGuildObligationContractHier _BLLogicClass;

        public RulesGuildObligationContractHierController(IBLRulesGuildObligationContractHier bLRulesGuildObligationContractHier)
        {
            _BLLogicClass = bLRulesGuildObligationContractHier;
        }

        protected override RulesGuildObligationContractHierEntity GetRecordDetail(RulesGuildObligationContractHierEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RulesGuildObligationContractHierEntity> GridSearch(RulesGuildObligationContractHierEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RulesGuildObligationContractHierTreeModel> TreeSearch(RulesGuildObligationContractHierTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(RulesGuildObligationContractHierTreeModel sourceObj, RulesGuildObligationContractHierTreeModel destinationObj)
        {
            destinationObj.NodeType = sourceObj.NodeType;
            destinationObj.NodeLevelNumber2 = sourceObj.NodeLevelNumber2;
            destinationObj.NodeLevelNumber3 = sourceObj.NodeLevelNumber3;
            destinationObj.ContractVersionId = sourceObj.ContractVersionId;
            destinationObj.GuildStkRoleId = sourceObj.GuildStkRoleId;
            destinationObj.VersionNameId = sourceObj.VersionNameId;
        }
    }

    public class RulesGuildObligationController : GridController<RulesGuildObligationModelEntity, RulesGuildObligationCalculationMatrixEntity>
    {
        private readonly IBLRulesGuildObligation _BLLogicClass;
        private IHostingEnvironment _env;

        public RulesGuildObligationController(IBLRulesGuildObligation blRulesGuildObligation, IHostingEnvironment env)
        {
            _env = env;
            _BLLogicClass = blRulesGuildObligation;
        }

        protected override List<RulesGuildObligationCalculationMatrixEntity> GridSearch(RulesGuildObligationModelEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesGuildObligationModelEntity GetRecordDetail(RulesGuildObligationModelEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            RulesGuildObligationModelEntity objData = new RulesGuildObligationModelEntity();
            if (searchModel != null && searchModel.Mode == "Add")
            {
                objData.DependentDetailEntity = new RulesGuildObligationDependentDetailEntity();
                objData.DetailSelEntity = new RulesGuildObligationDetailSelEntity();
                objData.DetailSelEntity.FormulaCode = searchModel.FormulaCode.Split('~')[0];
                if (objData.DetailSelEntity.FormulaCode == "RES13")
                {
                    searchModel.FormulaCode = objData.DetailSelEntity.FormulaCode;
                    RulesGuildObligationModelEntity objRes13 = _BLLogicClass.GetRecordDetail(searchModel, message);
                    objData.DependentDetailEntity.DetailEntity.R2MGroupCode = objRes13.DependentDetailEntity.DetailEntity.R2MGroupCode;
                    objData.DependentDetailEntity.DetailEntity.MFMCode = objRes13.DependentDetailEntity.DetailEntity.MFMCode;
                }
            }
            else
                objData = _BLLogicClass.GetRecordDetail(searchModel, message);
            if ((searchModel != null && (searchModel.Mode == "Add" || searchModel.Mode == "View" || searchModel.Mode == "Edit")) && objData.DependentDetailEntity != null)
            {
                using (StreamReader r = new StreamReader(_env.ContentRootPath + AppSettings.GetResRulesGridModelMapping()))
                {
                    List<ResRulesGridColMapping> objMappingData = JsonConvert.DeserializeObject<List<ResRulesGridColMapping>>(r.ReadToEnd());
                    ResRulesGridColMapping objResult = objMappingData.Where(o => o.RuleName == objData.DetailSelEntity.FormulaCode).FirstOrDefault();
                    if (objResult != null)
                    {
                        objData.DependentDetailEntity.GridModel = objResult.GridModel;
                        objData.DependentDetailEntity.GridModelSecond = objResult.GridModelSecond;
                        objData.DependentDetailEntity.GridModelThird = objResult.GridModelThird;
                    }
                    objMappingData = null;
                    objResult = null;
                }
            }
            return objData;
        }

        protected override void InternalUpdateNewDetails(RulesGuildObligationModelEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesGuildObligationModelEntity InternalUpdateExistingDetails(RulesGuildObligationModelEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesGuildObligationModelEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}