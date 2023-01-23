using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Rules Minimums Contract Type List
    public class RulesMinimumsContractTypeListController : PageController<RulesMinimumsContractTypeListEntity>
    {
        private readonly IBLRulesMinimumsContractTypeList _BLLogicClass;

        public RulesMinimumsContractTypeListController(IBLRulesMinimumsContractTypeList blRulesMinimumsContractTypeList)
        {
            _BLLogicClass = blRulesMinimumsContractTypeList;
        }

        protected override List<RulesMinimumsContractTypeListEntity> GridSearch(RulesMinimumsContractTypeListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesMinimumsContractTypeListEntity GetRecordDetail(RulesMinimumsContractTypeListEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override RulesMinimumsContractTypeListEntity InternalUpdateExistingDetails(RulesMinimumsContractTypeListEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(RulesMinimumsContractTypeListEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesMinimumsContractTypeListEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Minimums Initial Compensation
    public class RulesMinimumInitialCompensationController : PageController<RulesMinimumInitialCompensationEntity>
    {
        private readonly IBLRulesMinimumInitialCompensation _BLLogicClass;

        public RulesMinimumInitialCompensationController(IBLRulesMinimumInitialCompensation blRulesMinimumInitialCompensation)
        {
            _BLLogicClass = blRulesMinimumInitialCompensation;
        }

        protected override List<RulesMinimumInitialCompensationEntity> GridSearch(RulesMinimumInitialCompensationEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override RulesMinimumInitialCompensationEntity GetRecordDetail(RulesMinimumInitialCompensationEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesMinimumInitialCompensationEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesMinimumInitialCompensationEntity InternalUpdateExistingDetails(RulesMinimumInitialCompensationEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesMinimumInitialCompensationEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Initial Compensation By Job Category
    public class RulesInitialCompByJobCategoryController : GridController<RulesInitialCompByJobCategoryEntity, RulesInitialCompByJobCategoryEntity>
    {
        private readonly IBLRulesInitialCompByJobCategory _BLLogicClass;

        public RulesInitialCompByJobCategoryController(IBLRulesInitialCompByJobCategory blRulesInitialCompByJobCategory)
        {
            _BLLogicClass = blRulesInitialCompByJobCategory;
        }

        protected override RulesInitialCompByJobCategoryEntity GetRecordDetail(RulesInitialCompByJobCategoryEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<RulesInitialCompByJobCategoryEntity> GridSearch(RulesInitialCompByJobCategoryEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesInitialCompByJobCategoryEntity InternalUpdateExistingDetails(RulesInitialCompByJobCategoryEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Minimums By Made For Market
    public class RulesMinimumsByMadeForMarketController : GridController<RulesMinimumsByMadeForMarketEntity, RulesMinimumsByMadeForMarketGridModel>
    {
        private readonly IBLRulesMinimumsByMadeForMarket _BLLogicClass;

        public RulesMinimumsByMadeForMarketController(IBLRulesMinimumsByMadeForMarket blRulesMinimumsByMadeForMarket)
        {
            _BLLogicClass = blRulesMinimumsByMadeForMarket;
        }

        protected override List<RulesMinimumsByMadeForMarketGridModel> GridSearch(RulesMinimumsByMadeForMarketEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesMinimumsByMadeForMarketEntity GetRecordDetail(RulesMinimumsByMadeForMarketEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesMinimumsByMadeForMarketEntity InternalUpdateExistingDetails(RulesMinimumsByMadeForMarketEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Minimums 
    public class RulesMinimumsController : GridController<RulesMinimumsEntity, RulesMinimumsGridModel>
    {
        private readonly IBLRulesMinimums _BLLogicClass;

        public RulesMinimumsController(IBLRulesMinimums blRulesMinimums)
        {
            _BLLogicClass = blRulesMinimums;
        }

        protected override List<RulesMinimumsGridModel> GridSearch(RulesMinimumsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesMinimumsEntity GetRecordDetail(RulesMinimumsEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override RulesMinimumsEntity InternalUpdateExistingDetails(RulesMinimumsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Minimums Prime Time Base
    public class RulesMinimumsPrimeTimeBaseController : GridController<RulesMinimumsPrimeTimeBaseEntity, RulesMinimumsPrimeTimeBaseGridModel>
    {
        private readonly IBLRulesMinimumsPrimeTimeBase _BLLogicClass;

        public RulesMinimumsPrimeTimeBaseController(IBLRulesMinimumsPrimeTimeBase blRulesMinimumsPrimeTimeBase)
        {
            _BLLogicClass = blRulesMinimumsPrimeTimeBase;
        }

        protected override List<RulesMinimumsPrimeTimeBaseGridModel> GridSearch(RulesMinimumsPrimeTimeBaseEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override RulesMinimumsPrimeTimeBaseEntity GetRecordDetail(RulesMinimumsPrimeTimeBaseEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesMinimumsPrimeTimeBaseEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesMinimumsPrimeTimeBaseEntity InternalUpdateExistingDetails(RulesMinimumsPrimeTimeBaseEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesMinimumsPrimeTimeBaseEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Minimums Time and Salary Units
    public class RulesMinimumsTimeSalaryUnitsController : GridController<RulesMinimumsTimeSalaryUnitsEntity, RulesMinimumsTimeSalaryUnitsGridModel>
    {
        private readonly IBLRulesMinimumsTimeSalaryUnits _BLLogicClass;

        public RulesMinimumsTimeSalaryUnitsController(IBLRulesMinimumsTimeSalaryUnits blBLRulesMinimumsTimeSalaryUnits)
        {
            _BLLogicClass = blBLRulesMinimumsTimeSalaryUnits;
        }

        protected override List<RulesMinimumsTimeSalaryUnitsGridModel> GridSearch(RulesMinimumsTimeSalaryUnitsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override RulesMinimumsTimeSalaryUnitsEntity GetRecordDetail(RulesMinimumsTimeSalaryUnitsEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesMinimumsTimeSalaryUnitsEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesMinimumsTimeSalaryUnitsEntity InternalUpdateExistingDetails(RulesMinimumsTimeSalaryUnitsEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesMinimumsTimeSalaryUnitsEntity deleteEntity, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit  
    public class RulesMinimumsAllocationJobCatController : PageController<RulesMinimumsAllocationJobCatEntity>
    {
        private readonly IBLRulesMinimumsAllocationJobCat _BLLogicClass;

        public RulesMinimumsAllocationJobCatController(IBLRulesMinimumsAllocationJobCat blRulesMinimumsAllocationJobCat)
        {
            _BLLogicClass = blRulesMinimumsAllocationJobCat;
        }

        protected override List<RulesMinimumsAllocationJobCatEntity> GridSearch(RulesMinimumsAllocationJobCatEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesMinimumsAllocationJobCatEntity GetRecordDetail(RulesMinimumsAllocationJobCatEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override void InternalUpdateNewDetails(RulesMinimumsAllocationJobCatEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesMinimumsAllocationJobCatEntity InternalUpdateExistingDetails(RulesMinimumsAllocationJobCatEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public class RulesMinimumsAllocationJobCatHistoryController : PageController<RulesMinimumsAllocationJobCatHistoryEntity>
    {
        private readonly IBLRulesMinimumsAllocationJobCatHistory _BLLogicClass;

        public RulesMinimumsAllocationJobCatHistoryController(IBLRulesMinimumsAllocationJobCatHistory blRulesMinimumsAllocationJobCatHistory)
        {
            _BLLogicClass = blRulesMinimumsAllocationJobCatHistory;
        }

        protected override List<RulesMinimumsAllocationJobCatHistoryEntity> GridSearch(RulesMinimumsAllocationJobCatHistoryEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesMinimumsAllocationJobCatHistoryEntity GetRecordDetail(RulesMinimumsAllocationJobCatHistoryEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
    #endregion
}