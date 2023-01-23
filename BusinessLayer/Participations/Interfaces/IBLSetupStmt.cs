using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    #region Setup Stmt Main
    public interface IBLSetupStmt
    {
        SetupStmtEntity GetRecordDetail(SetupStmtEntity searchContext, ExceptionMessage message);
        void Add(SetupStmtEntity entity, ExceptionMessage message);
        SetupStmtEntity Update(SetupStmtEntity entity, ExceptionMessage message);
        SetupStmtEntity Delete(SetupStmtEntity deleteEntity, ExceptionMessage message);
        SetupDocumentSelectionEntity GetDocumentSelectionOverridden(SetupDocumentSelectionEntity searchContext, ExceptionMessage message);
        SetupDocumentSelectionEntity UpdateStmtDocumentPeriod(SetupDocumentSelectionEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLSetupStmtSearch
    {
        List<SetupStmtSearchEntity> GetRecordList(SetupStmtSearchEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupStmtHierarchy
    {
        List<SetupStmtHierarchyTreeModel> GetRecordList(SetupStmtHierarchyTreeModel searchContext, ExceptionMessage message);
    }
    #endregion

    #region Setup Stmt Itemhierarchy
    public interface IBLSetupStmtItemHierarchy
    {
        SetupStmtItemHierarchyEntity GetRecordDetail(SetupStmtItemHierarchyEntity searchContext, ExceptionMessage message);
        void Add(SetupStmtItemHierarchyEntity entity, ExceptionMessage message);
        SetupStmtItemHierarchyEntity Update(SetupStmtItemHierarchyEntity entity, ExceptionMessage message);
        SetupStmtItemHierarchyEntity Delete(SetupStmtItemHierarchyEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupStmtItemHierarchyDetail
    {
        List<SetupStmtItemHierarchyTreeModel> GetRecordList(SetupStmtItemHierarchyTreeModel searchContext, ExceptionMessage message);
    }

    public interface IBLSetupStmtItemHierAdjustmentHistory
    {
        List<ItemHierAdjustmentHistoryEntity> GetRecordList(ItemHierAdjustmentHistoryEntity searchContext, ExceptionMessage message);
        List<ItemHierAdjustmentCopyToEntity> GetCopyToList(ItemHierAdjustmentCopyToEntity searchContext, ExceptionMessage message);
        ItemHierAdjustmentHistoryEntity Update(ItemHierAdjustmentHistoryEntity entity, ExceptionMessage message);
    }

    public interface IBLEventCode
    {
        List<EventCodeEntity> GetRecordList(EventCodeEntity searchContext, ExceptionMessage message);
    }
    #endregion

    public interface IBLFormat
    {
        List<FormatEntity> GetRecordList(FormatEntity searchContext, ExceptionMessage message);
        FormatEntity GetRecordDetail(FormatEntity searchContext, ExceptionMessage message);
        void Add(FormatEntity entity, ExceptionMessage message);
        FormatEntity Update(FormatEntity entity, ExceptionMessage message);
        FormatEntity Delete(FormatEntity deleteEntity, ExceptionMessage message);
    }

    #region Setup Stmt Schedule A Hierarchy
    public interface IBLSetupStmtSchdAHierarchy
    {
        List<SetupStmtScheduleAHierarchyTreeModel> GetRecordList(SetupStmtScheduleAHierarchyTreeModel searchContext, ExceptionMessage message);
        SetupStmtScheduleAHierarchyEntity GetRecordDetail(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message);
        void Add(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message);
        SetupStmtScheduleAHierarchyEntity Update(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message);
        void Delete(SetupStmtScheduleAHierarchyEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupStmtSchdAHierarchyColumnOrder
    {
        List<ScheduleAHierarchyColumnOrderEntity> GetRecordList(ScheduleAHierarchyColumnOrderEntity searchContext, ExceptionMessage message);
        ScheduleAHierarchyColumnOrderEntity Resequence(ScheduleAHierarchyColumnOrderEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupStmtSchdAHierarchyRowOrder
    {
        List<ScheduleAHierarchyRowOrderEntity> GetRecordList(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message);
        ScheduleAHierarchyRowOrderEntity GetRecordDetail(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message);
        void Add(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message);
        ScheduleAHierarchyRowOrderEntity Update(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message);
        void Delete(ScheduleAHierarchyRowOrderEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupStmtItemHierarchyRoyaltyRate
    {
        List<ItemHierRoyaltyRateEntity> GetRecordList(ItemHierRoyaltyRateEntity searchContext, ExceptionMessage message);
        ItemHierRoyaltyRateEntity GetRecordDetail(ItemHierRoyaltyRateEntity searchContext, ExceptionMessage message);        
        ItemHierRoyaltyRateEntity Update(ItemHierRoyaltyRateEntity updateEntity, ExceptionMessage message);        
    }

    public interface IBLSetupStmtFormatExcludes
    { 
        List<ExcludesEntity> GetRecordList(ExcludesEntity searchContext, ExceptionMessage message);
    }
    #endregion

    public interface IBLTerritoryList
    {
        List<TerritoryListEntity> GetRecordList(TerritoryListEntity searchContext, ExceptionMessage message);
    }

    #region Setup Stmt 3rd Party Participations
    public interface IBLSetupStmtThirdPartyParticipation
    {
        List<SetupStmtThirdPartyParticipationEntity> GetRecordList(SetupStmtThirdPartyParticipationEntity searchContext, ExceptionMessage message);
        SetupStmtThirdPartyParticipationEntity GetRecordDetail(SetupStmtThirdPartyParticipationEntity searchContext, ExceptionMessage message);
        SetupStmtThirdPartyParticipationEntity Update(SetupStmtThirdPartyParticipationEntity entity, ExceptionMessage message);
    }
    #endregion
}
