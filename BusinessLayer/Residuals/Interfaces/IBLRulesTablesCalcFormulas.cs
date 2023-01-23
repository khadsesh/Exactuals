using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Residuals.Interfaces
{
    public interface IBLRulesTablesCalcFormulas
    {
        List<RulesTablesCalcFormulasGridModel> GetRecordList(RulesTablesCalcFormulasEntity searchContext, ExceptionMessage message);
        RulesTablesCalcFormulasEntity GetRecordDetail(RulesTablesCalcFormulasEntity searchContext, ExceptionMessage message);
        void Add(RulesTablesCalcFormulasEntity addEntity, ExceptionMessage message);
        RulesTablesCalcFormulasEntity Update(RulesTablesCalcFormulasEntity updateEntity, ExceptionMessage message);
        RulesTablesCalcFormulasEntity Delete(RulesTablesCalcFormulasEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLRulesTablesCalcFormulasMarketMatrix
    {
        List<RulesTablesCalcFormulasMarketEntity> GetRecordList(RulesTablesCalcFormulasMarketEntity searchContext, ExceptionMessage message);
    }
    
    #region Time Slot Conversion
    public interface IBLRulesTablesTimeSlotConversion
    {
        List<RulesTablesTimeSlotConversionEntity> GetRecordList(RulesTablesTimeSlotConversionEntity searchContext, ExceptionMessage message);
        RulesTablesTimeSlotConversionEntity GetRecordDetail(RulesTablesTimeSlotConversionEntity searchContext, ExceptionMessage message);
        void Add(RulesTablesTimeSlotConversionEntity addEntity, ExceptionMessage message);
        RulesTablesTimeSlotConversionEntity Update(RulesTablesTimeSlotConversionEntity updateEntity, ExceptionMessage message);
        RulesTablesTimeSlotConversionEntity Delete(RulesTablesTimeSlotConversionEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Allocation Base List
    public interface IBLRulesTablesAllocationBaseList
    {
        List<RulesTablesAllocationBaseEntity> GetRecordList(RulesTablesAllocationBaseListEntity searchContext, ExceptionMessage message);
        RulesTablesAllocationBaseListEntity Update(RulesTablesAllocationBaseListEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region SAP Market Format Mapping List
    public interface IBLRulesTablesSAPMktFmtMapping
    {
        List<RulesTablesSAPMktFmtMappingEntity> GetRecordList(RulesTablesSAPMktFmtMappingListEntity searchContext, ExceptionMessage message);
        RulesTablesSAPMktFmtMappingListEntity Update(RulesTablesSAPMktFmtMappingListEntity updateEntity, ExceptionMessage message);
        RulesTablesSAPMktFmtMappingListEntity Delete(RulesTablesSAPMktFmtMappingListEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region SAP GL Account Mapping List
    public interface IBLRulesTablesSAPGLAccMapping
    {
        List<RulesTablesSAPGLAccMappingEntity> GetRecordList(RulesTablesSAPGLAccMappingListEntity searchContext, ExceptionMessage message);
        RulesTablesSAPGLAccMappingListEntity Update(RulesTablesSAPGLAccMappingListEntity updateEntity, ExceptionMessage message);
        RulesTablesSAPGLAccMappingListEntity Delete(RulesTablesSAPGLAccMappingListEntity deleteEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Tables Platform Maintenance
    public interface IBLRulesTablesPlatformMaintenance
    {
        List<RulesTablesPlatformMaintenanceGridModel> GetRecordList(RulesTablesPlatformMaintenanceEntity searchModel, ExceptionMessage message);
        RulesTablesPlatformMaintenanceEntity Update(RulesTablesPlatformMaintenanceEntity updateEntity, ExceptionMessage message);
    }
    #endregion

    #region Rules Tables Platform Subscriber Maintenance
    public interface IBLRulesTablesPlatformSubscriberMaintenance
    {
        List<RulesTablesPlatformSubscriberMaintenanceGridModel> GetRecordList(RulesTablesPlatformSubscriberMaintenanceEntity searchModel, ExceptionMessage message);
        RulesTablesPlatformSubscriberMaintenanceEntity Update(RulesTablesPlatformSubscriberMaintenanceEntity updateEntity, ExceptionMessage message);
    }
    #endregion
}

