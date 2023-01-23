using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Rules Pension Percent
    public interface IBLRulesPensionPercent
    {
        List<RulesPensionPercentList> GetRecordList(RulesPensionPercentEntity searchContext, ExceptionMessage message);
        RulesPensionPercentEntity GetRecordDetail(RulesPensionPercentEntity searchContext, ExceptionMessage message);
        RulesPensionPercentEntity Update(RulesPensionPercentEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Pension Ceiling
    public interface IBLRulesPensionCeiling
    {
        List<RulesPensionCeilingList> GetRecordList(RulesPensionCeilingEntity searchContext, ExceptionMessage message);
        RulesPensionCeilingEntity GetRecordDetail(RulesPensionCeilingEntity updateEntity, ExceptionMessage message);
        RulesPensionCeilingEntity Update(RulesPensionCeilingEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Pension Codes
    public interface IBLRulesPensionCodes
    {
        List<RulesPensionCodesEntity> GetRecordList(RulesPensionCodesEntity searchContext, ExceptionMessage message);
        RulesPensionCodesEntity GetRecordDetail(RulesPensionCodesEntity searchContext, ExceptionMessage message);
        void Add(RulesPensionCodesEntity addEntity, ExceptionMessage message);
        RulesPensionCodesEntity Update(RulesPensionCodesEntity updateEntity, ExceptionMessage message);
        RulesPensionCodesEntity Delete(RulesPensionCodesEntity deleteEntity, ExceptionMessage message);
    }
    #endregion
}
