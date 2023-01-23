using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLSetupTalent
    {
        List<SetupTalentGridModel> GetRecordList(SetupTalentEntity searchContext, ExceptionMessage message);
        SetupTalentEntity GetRecordDetail(SetupTalentEntity searchContext, ExceptionMessage message);
        void Add(SetupTalentEntity addEntity, ExceptionMessage message);
        SetupTalentEntity Update(SetupTalentEntity updateEntity, ExceptionMessage message);
        SetupTalentEntity Delete(SetupTalentEntity deleteEntity, ExceptionMessage message);
    }

    #region Payee/Benefic
    public interface IBLSetupTalentPayeeBenefic
    {
        List<SetupTalentPayeeBeneficGridModel> GetRecordList(SetupTalentPayeeBeneficEntity searchContext, ExceptionMessage message);
        SetupTalentPayeeBeneficEntity GetRecordDetail(SetupTalentPayeeBeneficEntity searchContext, ExceptionMessage message);
        void Add(SetupTalentPayeeBeneficEntity addEntity, ExceptionMessage message);
        SetupTalentPayeeBeneficEntity Update(SetupTalentPayeeBeneficEntity updateEntity, ExceptionMessage message);
        SetupTalentPayeeBeneficEntity Delete(SetupTalentPayeeBeneficEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Setup Report
    public interface IBLSetupTalentReport
    {
        List<SetupTalentReportProductGridModel> GetRecordList(SetupTalentReportEntity searchContext, ExceptionMessage message);
        SetupTalentReportEntity GetRecordDetail(SetupTalentReportEntity searchContext, ExceptionMessage message);
    }
    #endregion
}