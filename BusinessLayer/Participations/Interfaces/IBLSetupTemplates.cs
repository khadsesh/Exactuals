using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLSetupTempFeeTemplate
    {
        List<SetupTempFeeTemplateEntity> GetRecordList(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message);
        SetupTempFeeTemplateEntity GetRecordDetail(SetupTempFeeTemplateEntity searchContext, ExceptionMessage message);
        SetupTempFeeTemplateEntity Update(SetupTempFeeTemplateEntity entity, ExceptionMessage message);
        void Add(SetupTempFeeTemplateEntity entity, ExceptionMessage message);
        SetupTempFeeTemplateEntity Delete(SetupTempFeeTemplateEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupTempTerrTemplate
    {
        List<SetupTempTerrTemplateEntity> GetRecordList(SetupTempTerrTemplateEntity searchContext, ExceptionMessage message);
        SetupTempTerrTemplateEntity GetRecordDetail(SetupTempTerrTemplateEntity searchContext, ExceptionMessage message);
        void Add(SetupTempTerrTemplateEntity entity, ExceptionMessage message);
        SetupTempTerrTemplateEntity Update(SetupTempTerrTemplateEntity entity, ExceptionMessage message);
        SetupTempTerrTemplateEntity Delete(SetupTempTerrTemplateEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupTempTerrTemplateTerritory
    {
        TerritoryHierarchyEntity GetRecordDetail(TerritoryHierarchyEntity searchContext, ExceptionMessage message);
        void Add(TerritoryHierarchyEntity entity, ExceptionMessage message);
        TerritoryHierarchyEntity Update(TerritoryHierarchyEntity entity, ExceptionMessage message);
        TerritoryHierarchyEntity Delete(TerritoryHierarchyEntity deleteEntity, ExceptionMessage message);
        List<TerritoryHierarchyTreeModel> GetRecordList(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message);
        TerritoryHierarchyEntity MoveTo(List<TerritoryHierarchyEntity> moveToEntity, ExceptionMessage message);
        List<TerritoryHierarchyEntity> GetRecordListIdentifyNew(TerritoryHierarchyTreeModel searchContext, ExceptionMessage message);
        TerritoryHierarchyEntity IdentifyNewUpdate(TerritoryHierarchyEntity identifyNewEntity, ExceptionMessage message);       
    }

    public interface IBLSetupTempStmtTemplateWizardOrder
    {
        List<SetupTempStmtTemplateWizardOrderEntity> GetRecordList(SetupTempStmtTemplateWizardOrderEntity searchContext, ExceptionMessage message);
        SetupTempStmtTemplateWizardOrderEntity Update(SetupTempStmtTemplateWizardOrderEntity entity, ExceptionMessage message);
    }

    #region Setup templates List Management Exception Report
    public interface IBLSetupTempListMgmtExceptionReport
    {
        List<SetupTempListMgmtExceptionReportEntity> GetRecordList(SetupTempListMgmtExceptionReportEntity searchContext, ExceptionMessage message);
        SetupTempListMgmtExceptionReportEntity GetRecordDetail(SetupTempListMgmtExceptionReportEntity searchContext, ExceptionMessage message);
    }
    #endregion

    public interface IBLSetupTempTerrTemplateMgmt
    {
        List<SetupTempTerrTemplateMgmtEntity> GetRecordList(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message);
        SetupTempTerrTemplateMgmtEntity GetRecordDetail(SetupTempTerrTemplateMgmtEntity searchContext, ExceptionMessage message);
        SetupTempTerrTemplateMgmtEntity Update(SetupTempTerrTemplateMgmtEntity entity, ExceptionMessage message);
        void Add(SetupTempTerrTemplateMgmtEntity entity, ExceptionMessage message);
        SetupTempTerrTemplateMgmtEntity Delete(SetupTempTerrTemplateMgmtEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSetupTempTerrTemplateMgmtTerritory
    {
        List<TerritoryShortEntity> GetRecordList(TerritoryShortEntity searchContext, ExceptionMessage message);       
    }

    public interface IBLSetupTempTemplateListMgmt
    {
        List<SetupTempTemplateListMgmtEntity> GetRecordList(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message);
        SetupTempTemplateListMgmtEntity GetRecordDetail(SetupTempTemplateListMgmtEntity searchContext, ExceptionMessage message);
        SetupTempTemplateListMgmtEntity Update(SetupTempTemplateListMgmtEntity entity, ExceptionMessage message);        
    }

    public interface IBLSetupTempFeeItem
    {
        List<SetupTempFeeItemGridModel> GetRecordList(SetupTempFeeItemEntity searchContext, ExceptionMessage message);
        SetupTempFeeItemEntity GetRecordDetail(SetupTempFeeItemEntity searchContext, ExceptionMessage message);
        void Add(SetupTempFeeItemEntity entity, ExceptionMessage message);
        SetupTempFeeItemEntity Update(SetupTempFeeItemEntity entity, ExceptionMessage message);
        void Delete(SetupTempFeeItemEntity deleteEntity, ExceptionMessage message);
    }
}