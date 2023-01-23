using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLSetupContractHierarchy
    {
        List<SetupContractHierarchyTreeModel> GetContractGroupList(SetupContractHierarchyTreeModel SearchContext, ExceptionMessage message);
    }

    public interface IBLSetupContractStmtFrequency
    {
        List<SetupContractStmtFrequencyEntity> GetStmtFrequencyList(SetupContractStmtFrequencyEntity SearchContext, ExceptionMessage message);
        SetupContractStmtFrequencyEntity GetRecordDetail(SetupContractStmtFrequencyEntity searchContext, ExceptionMessage message);
        SetupContractStmtFrequencyEntity Update(SetupContractStmtFrequencyEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLSetupContractHistory
    {
        List<SetupContractHistoryEntity> GetRecordList(SetupContractHistoryEntity searchContext, ExceptionMessage message);
        List<SetupContractHistoryReportEntity> GetReport(SetupContractHistoryReportEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupContractStmtProcOrder
    {
        List<SetupContractStmtProcOrderEntity> GetRecordList(SetupContractStmtProcOrderEntity searchContext, ExceptionMessage message);
        SetupContractStmtProcOrderEntity Resequence(SetupContractStmtProcOrderEntity resequenceEntity, ExceptionMessage message);
        List<SetupContractStmtProcOrderEntity> GetUnassignList(SetupContractStmtProcOrderEntity searchContext, ExceptionMessage message);
        void UpdateAssignUnassignList(SetupContractStmtProcOrderEntity assignRemoveEntity, ExceptionMessage message);
    }

    public interface IBLSetupContractStmtCopy
    {
        SetupContractStmtCopyEntity Update(SetupContractStmtCopyEntity entity, ExceptionMessage message);
    }

    public interface IBLSetupContractComments
    {
        List<SetupContractCommentsEntity> GetRecordList(SetupContractCommentsEntity searchContext, ExceptionMessage message);
        SetupContractCommentsEntity GetRecordDetail(SetupContractCommentsEntity searchContext, ExceptionMessage message);
        void Add(SetupContractCommentsEntity addEntity, ExceptionMessage message);
        SetupContractCommentsEntity Update(SetupContractCommentsEntity updateEntity, ExceptionMessage message);
    }

    public interface IBLSetupContractTerrHier
    {
        TerritoryHierarchyEntity GetRecordDetail(TerritoryHierarchyEntity searchContext, ExceptionMessage message);
        void Add(TerritoryHierarchyEntity entity, ExceptionMessage message);
        TerritoryHierarchyEntity Update(TerritoryHierarchyEntity entity, ExceptionMessage message);
        TerritoryHierarchyEntity Delete(TerritoryHierarchyEntity deleteEntity, ExceptionMessage message);
        List<TerritoryHierarchyTreeModel> GetRecordList(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message);
        TerritoryHierarchyEntity MoveTo(List<TerritoryHierarchyEntity> moveToEntity, ExceptionMessage message);
        List<TerritoryHierarchyEntity> GetRecordListIdentifyNew(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message);
        TerritoryHierarchyEntity IdentifyNewUpdate(TerritoryHierarchyEntity identifyNewEntity, ExceptionMessage message);                
        TerritoryHierarchyEntity MassMoveUpdate(TerritoryHierarchyEntity massMoveEntity, ExceptionMessage message);
    }

    public interface IBLSetupContract
    {
        SetupContractEntity GetRecordDetail(SetupContractEntity searchContext, ExceptionMessage message);
        void Add(SetupContractEntity entity, ExceptionMessage message);
        SetupContractEntity Update(SetupContractEntity entity, ExceptionMessage message);
        SetupContractEntity Delete(SetupContractEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupContractGroup
    {
        ContractRouteStatus GetContractRouteStatus(ContractRouteStatus searchContext, ExceptionMessage message);
    }

    public interface IBLSetupContractCopyContract
    {
        void Copy(SetupContractCopyContractEntity entity, ExceptionMessage message);

        void ValidateCopyContract(SetupContractCopyContractEntity entity, ExceptionMessage message);
    }

    public interface IBLSetupContractSnapshot
    {
        List<SetupContractSnapshotEntity> GetRecordList(SetupContractSnapshotEntity searchContext, ExceptionMessage message);
    }

    public interface IBLSetupContractAbstract
    {
        void Add(AbstractEntity updateEntity, ExceptionMessage message);
        AbstractEntity Update(AbstractEntity updateEntity, ExceptionMessage message);
    }
}