using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;
namespace WebUILayer.Controllers.Residuals
{
    #region Rules Pension Percent 
    public class RulesPensionPercentController : GridController<RulesPensionPercentEntity, RulesPensionPercentList>
    {
        private readonly IBLRulesPensionPercent _BLLogicClass;

        public RulesPensionPercentController(IBLRulesPensionPercent blRulesPensionPercent)
        {
            _BLLogicClass = blRulesPensionPercent;
        }

        protected override List<RulesPensionPercentList> GridSearch(RulesPensionPercentEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesPensionPercentEntity GetRecordDetail(RulesPensionPercentEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override RulesPensionPercentEntity InternalUpdateExistingDetails(RulesPensionPercentEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Pension Ceiling 
    public class RulesPensionCeilingController : GridController<RulesPensionCeilingEntity, RulesPensionCeilingList>
    {
        private readonly IBLRulesPensionCeiling _BLLogicClass;

        public RulesPensionCeilingController(IBLRulesPensionCeiling blRulesPensionCeiling)
        {
            _BLLogicClass = blRulesPensionCeiling;
        }

        protected override List<RulesPensionCeilingList> GridSearch(RulesPensionCeilingEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesPensionCeilingEntity GetRecordDetail(RulesPensionCeilingEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override RulesPensionCeilingEntity InternalUpdateExistingDetails(RulesPensionCeilingEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Pension Codes
    public class RulesPensionCodesController : PageController<RulesPensionCodesEntity>
    {
        private readonly IBLRulesPensionCodes _BLLogicClass;

        public RulesPensionCodesController(IBLRulesPensionCodes blRulesPensionCodes)
        {
            _BLLogicClass = blRulesPensionCodes;
        }

        protected override List<RulesPensionCodesEntity> GridSearch(RulesPensionCodesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesPensionCodesEntity GetRecordDetail(RulesPensionCodesEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(RulesPensionCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(updatedEntity, message);
        }

        protected override RulesPensionCodesEntity InternalUpdateExistingDetails(RulesPensionCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesPensionCodesEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(updatedEntity, message);
        }
    }
    #endregion
}
