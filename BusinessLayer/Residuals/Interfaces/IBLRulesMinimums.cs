using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Rules Minimums Contract Type List
    public interface IBLRulesMinimumsContractTypeList
    {
        List<RulesMinimumsContractTypeListEntity> GetRecordList(RulesMinimumsContractTypeListEntity searchContext, ExceptionMessage message);
        RulesMinimumsContractTypeListEntity GetRecordDetail(RulesMinimumsContractTypeListEntity searchContext, ExceptionMessage message);
        void Add(RulesMinimumsContractTypeListEntity updateEntity, ExceptionMessage message);
        RulesMinimumsContractTypeListEntity Update(RulesMinimumsContractTypeListEntity updateEntity, ExceptionMessage message);
        RulesMinimumsContractTypeListEntity Delete(RulesMinimumsContractTypeListEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Minimums Initial Compensation
    public interface IBLRulesMinimumInitialCompensation
    {
        List<RulesMinimumInitialCompensationEntity> GetRecordList(RulesMinimumInitialCompensationEntity searchContext, ExceptionMessage message);
        RulesMinimumInitialCompensationEntity GetRecordDetail(RulesMinimumInitialCompensationEntity searchContext, ExceptionMessage message);
        void Add(RulesMinimumInitialCompensationEntity entity, ExceptionMessage message);
        RulesMinimumInitialCompensationEntity Update(RulesMinimumInitialCompensationEntity entity, ExceptionMessage message);
        RulesMinimumInitialCompensationEntity Delete(RulesMinimumInitialCompensationEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Initial Compensation By Job Category
    public interface IBLRulesInitialCompByJobCategory
    {
        List<RulesInitialCompByJobCategoryEntity> GetRecordList(RulesInitialCompByJobCategoryEntity searchContext, ExceptionMessage message);
        RulesInitialCompByJobCategoryEntity Update(RulesInitialCompByJobCategoryEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Minimums By Made For Market
    public interface IBLRulesMinimumsByMadeForMarket
    {
        List<RulesMinimumsByMadeForMarketGridModel> GetRecordList(RulesMinimumsByMadeForMarketEntity searchContext, ExceptionMessage message);
        RulesMinimumsByMadeForMarketEntity Update(RulesMinimumsByMadeForMarketEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Minimums
    public interface IBLRulesMinimums
    {
        List<RulesMinimumsGridModel> GetRecordList(RulesMinimumsEntity searchContext, ExceptionMessage message);
        RulesMinimumsEntity GetRecordDetail(RulesMinimumsEntity updateEntity, ExceptionMessage message);
        RulesMinimumsEntity Update(RulesMinimumsEntity updateEntity, ExceptionMessage message);
    }
    #endregion


    #region Rules Minimums Prime Time Base
    public interface IBLRulesMinimumsPrimeTimeBase
    {
        List<RulesMinimumsPrimeTimeBaseGridModel> GetRecordList(RulesMinimumsPrimeTimeBaseEntity searchContext, ExceptionMessage message);
        RulesMinimumsPrimeTimeBaseEntity GetRecordDetail(RulesMinimumsPrimeTimeBaseEntity searchContext, ExceptionMessage message);
        void Add(RulesMinimumsPrimeTimeBaseEntity entity, ExceptionMessage message);
        RulesMinimumsPrimeTimeBaseEntity Update(RulesMinimumsPrimeTimeBaseEntity entity, ExceptionMessage message);
        RulesMinimumsPrimeTimeBaseEntity Delete(RulesMinimumsPrimeTimeBaseEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Minimums Time and Salary Units
    public interface IBLRulesMinimumsTimeSalaryUnits
    {
        List<RulesMinimumsTimeSalaryUnitsGridModel> GetRecordList(RulesMinimumsTimeSalaryUnitsEntity searchContext, ExceptionMessage message);
        RulesMinimumsTimeSalaryUnitsEntity GetRecordDetail(RulesMinimumsTimeSalaryUnitsEntity searchContext, ExceptionMessage message);
        void Add(RulesMinimumsTimeSalaryUnitsEntity entity, ExceptionMessage message);
        RulesMinimumsTimeSalaryUnitsEntity Update(RulesMinimumsTimeSalaryUnitsEntity entity, ExceptionMessage message);    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit
    public interface IBLRulesMinimumsAllocationJobCat
    {
        List<RulesMinimumsAllocationJobCatEntity> GetRecordList(RulesMinimumsAllocationJobCatEntity searchContext, ExceptionMessage message);
        void Add(RulesMinimumsAllocationJobCatEntity addEntity, ExceptionMessage message);
        RulesMinimumsAllocationJobCatEntity Update(RulesMinimumsAllocationJobCatEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Minimums Allocation by Job Category Unit History
    public interface IBLRulesMinimumsAllocationJobCatHistory
    {
        List<RulesMinimumsAllocationJobCatHistoryEntity> GetRecordList(RulesMinimumsAllocationJobCatHistoryEntity searchContext, ExceptionMessage message);
    }
    #endregion
}
