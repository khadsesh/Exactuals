using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    #region Rules Contract Due Dates
    public interface IBLRulesContractDueDates
    {
        List<RulesContractDueDatesEntity> GetRecordList(RulesContractDueDatesEntity searchContext, ExceptionMessage message);
        RulesContractDueDatesEntity GetRecordDetail(RulesContractDueDatesEntity searchContext, ExceptionMessage message);
        void Add(RulesContractDueDatesEntity addEntity, ExceptionMessage message);
        RulesContractDueDatesEntity Update(RulesContractDueDatesEntity updateEntity, ExceptionMessage message);
        RulesContractDueDatesEntity Delete(RulesContractDueDatesEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Contract Pension Groups
    public interface IBLRulesContractPensionGroups
    {
        List<RulesContractPensionGroupsGridModel> GetRecordList(RulesContractPensionGroupsEntity searchContext, ExceptionMessage message);
        RulesContractPensionGroupsEntity GetRecordDetail(RulesContractPensionGroupsEntity searchContext, ExceptionMessage message);
        void Add(RulesContractPensionGroupsEntity addEntity, ExceptionMessage message);
        RulesContractPensionGroupsEntity Update(RulesContractPensionGroupsEntity updateEntity, ExceptionMessage message);
        RulesContractPensionGroupsEntity Delete(RulesContractPensionGroupsEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Contract Allocation
    public interface IBLRulesContractAllocation
    {
        List<RulesContractAllocationEntity> GetRecordList(RulesContractAllocationEntity searchContext, ExceptionMessage message);
        RulesContractAllocationEntity GetRecordDetail(RulesContractAllocationEntity searchContext, ExceptionMessage message);
        void Add(RulesContractAllocationEntity addEntity, ExceptionMessage message);
        RulesContractAllocationEntity Update(RulesContractAllocationEntity updateEntity, ExceptionMessage message);
        RulesContractAllocationEntity Delete(RulesContractAllocationEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Contract Hierarchy
    public interface IBLRulesContractHierarchy
    {
        RulesContractHierarchyEntity GetRecordDetail(RulesContractHierarchyEntity searchContext, ExceptionMessage message);
        void Add(RulesContractHierarchyEntity addEntity, ExceptionMessage message);
        RulesContractHierarchyEntity Update(RulesContractHierarchyEntity updateEntity, ExceptionMessage message);
        RulesContractHierarchyEntity Delete(RulesContractHierarchyEntity deleteEntity, ExceptionMessage message);
    }
    #endregion
}