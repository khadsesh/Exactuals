using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Configuration;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    public class SetupTalentController : GridController<SetupTalentEntity, SetupTalentGridModel>
    {
        private readonly IBLSetupTalent _BLLogicClass;

        public SetupTalentController(IBLSetupTalent blSetupTalent)
        {
            _BLLogicClass = blSetupTalent;
        }

        protected override List<SetupTalentGridModel> GridSearch(SetupTalentEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentEntity GetRecordDetail(SetupTalentEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupTalentEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupTalentEntity InternalUpdateExistingDetails(SetupTalentEntity updatedEntity, ExceptionMessage message)
        {
            if (updatedEntity != null && updatedEntity.Mode == "deleteFile")
            {
                try
                {
                    if (System.IO.File.Exists(ConfigurationManager.AppSettings["TalentAdvanceExtractFolderPath"] + updatedEntity.FileName))
                        System.IO.File.Delete(ConfigurationManager.AppSettings["TalentAdvanceExtractFolderPath"] + updatedEntity.FileName);
                }
                catch (Exception ex) { message.LastUserMessage = ex.Message.ToString(); }
                return updatedEntity;
            }
            else
            {
                SetUserIdentity(message);
                return _BLLogicClass.Update(updatedEntity, message);
            }
        }

        protected override void InternalDeleteDetailsById(SetupTalentEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    #region Payee/Benefic
    public class SetupTalentPayeeBeneficController : GridController<SetupTalentPayeeBeneficEntity, SetupTalentPayeeBeneficGridModel>
    {
        private readonly IBLSetupTalentPayeeBenefic _BLLogicClass;

        public SetupTalentPayeeBeneficController(IBLSetupTalentPayeeBenefic blSetupTalentPayeeBenefic)
        {
            _BLLogicClass = blSetupTalentPayeeBenefic;
        }

        protected override List<SetupTalentPayeeBeneficGridModel> GridSearch(SetupTalentPayeeBeneficEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentPayeeBeneficEntity GetRecordDetail(SetupTalentPayeeBeneficEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(SetupTalentPayeeBeneficEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override SetupTalentPayeeBeneficEntity InternalUpdateExistingDetails(SetupTalentPayeeBeneficEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(SetupTalentPayeeBeneficEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Setup Report
    public class SetupTalentReportController : GridController<SetupTalentReportEntity, SetupTalentReportProductGridModel>
    {
        private readonly IBLSetupTalentReport _BLLogicClass;

        public SetupTalentReportController(IBLSetupTalentReport blSetupTalentReport)
        {
            _BLLogicClass = blSetupTalentReport;
        }

        protected override List<SetupTalentReportProductGridModel> GridSearch(SetupTalentReportEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override SetupTalentReportEntity GetRecordDetail(SetupTalentReportEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }
    }
    #endregion
}
