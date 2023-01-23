using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.ResidualsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Residuals
{
    #region Tables Calc Formulas
    public class RulesTablesCalcFormulasController : GridController<RulesTablesCalcFormulasEntity, RulesTablesCalcFormulasGridModel>
    {
        private readonly IBLRulesTablesCalcFormulas _BLLogicClass;

        public RulesTablesCalcFormulasController(IBLRulesTablesCalcFormulas blRulesTablesCalcFormulas)
        {
            _BLLogicClass = blRulesTablesCalcFormulas;
        }

        protected override List<RulesTablesCalcFormulasGridModel> GridSearch(RulesTablesCalcFormulasEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesCalcFormulasEntity GetRecordDetail(RulesTablesCalcFormulasEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesTablesCalcFormulasEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesTablesCalcFormulasEntity InternalUpdateExistingDetails(RulesTablesCalcFormulasEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesTablesCalcFormulasEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    public class RulesTablesCalcFormulasMarketMatrixController : PageController<RulesTablesCalcFormulasMarketEntity>
    {
        private readonly IBLRulesTablesCalcFormulasMarketMatrix _BLLogicClass;

        public RulesTablesCalcFormulasMarketMatrixController(IBLRulesTablesCalcFormulasMarketMatrix blRulesTablesCalcFormulasMarketMatrix)
        {
            _BLLogicClass = blRulesTablesCalcFormulasMarketMatrix;
        }

        protected override List<RulesTablesCalcFormulasMarketEntity> GridSearch(RulesTablesCalcFormulasMarketEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesCalcFormulasMarketEntity GetRecordDetail(RulesTablesCalcFormulasMarketEntity searchModel, ExceptionMessage message)
        {
            throw new System.NotImplementedException();
        }
    }
    #endregion

    #region Time Slot Conversion
    public class RulesTablesTimeSlotConversionController : PageController<RulesTablesTimeSlotConversionEntity>
    {
        private readonly IBLRulesTablesTimeSlotConversion _BLLogicClass;

        public RulesTablesTimeSlotConversionController(IBLRulesTablesTimeSlotConversion blRulesTablesTimeSlotConversion)
        {
            _BLLogicClass = blRulesTablesTimeSlotConversion;
        }

        protected override List<RulesTablesTimeSlotConversionEntity> GridSearch(RulesTablesTimeSlotConversionEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesTimeSlotConversionEntity GetRecordDetail(RulesTablesTimeSlotConversionEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override void InternalUpdateNewDetails(RulesTablesTimeSlotConversionEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override RulesTablesTimeSlotConversionEntity InternalUpdateExistingDetails(RulesTablesTimeSlotConversionEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesTablesTimeSlotConversionEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    #endregion

    #region Allocation Base List
    public class RulesTablesAllocationBaseListController : GridController<RulesTablesAllocationBaseListEntity, RulesTablesAllocationBaseEntity>
    {
        private readonly IBLRulesTablesAllocationBaseList _BLLogicClass;

        public RulesTablesAllocationBaseListController(IBLRulesTablesAllocationBaseList bLRulesTablesAllocationBaseList)
        {
            _BLLogicClass = bLRulesTablesAllocationBaseList;
        }

        protected override List<RulesTablesAllocationBaseEntity> GridSearch(RulesTablesAllocationBaseListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesAllocationBaseListEntity GetRecordDetail(RulesTablesAllocationBaseListEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesTablesAllocationBaseListEntity InternalUpdateExistingDetails(RulesTablesAllocationBaseListEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }

    #endregion

    #region SAP Market Format Mapping List

    public class RulesTablesSAPMktFmtMappingListController : GridController<RulesTablesSAPMktFmtMappingListEntity, RulesTablesSAPMktFmtMappingEntity>
    {
        private readonly IBLRulesTablesSAPMktFmtMapping _BLLogicClass;

        public RulesTablesSAPMktFmtMappingListController(IBLRulesTablesSAPMktFmtMapping bLRulesTablesSAPMktFmtMapping)
        {
            _BLLogicClass = bLRulesTablesSAPMktFmtMapping;
        }

        protected override List<RulesTablesSAPMktFmtMappingEntity> GridSearch(RulesTablesSAPMktFmtMappingListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesSAPMktFmtMappingListEntity GetRecordDetail(RulesTablesSAPMktFmtMappingListEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesTablesSAPMktFmtMappingListEntity InternalUpdateExistingDetails(RulesTablesSAPMktFmtMappingListEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesTablesSAPMktFmtMappingListEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region SAP GL Account Mapping List

    public class RulesTablesSAPGLAccMappingListController : GridController<RulesTablesSAPGLAccMappingListEntity, RulesTablesSAPGLAccMappingEntity>
    {
        private readonly IBLRulesTablesSAPGLAccMapping _BLLogicClass;

        public RulesTablesSAPGLAccMappingListController(IBLRulesTablesSAPGLAccMapping bLRulesTablesSAPGLAccMapping)
        {
            _BLLogicClass = bLRulesTablesSAPGLAccMapping;
        }

        protected override List<RulesTablesSAPGLAccMappingEntity> GridSearch(RulesTablesSAPGLAccMappingListEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesSAPGLAccMappingListEntity GetRecordDetail(RulesTablesSAPGLAccMappingListEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesTablesSAPGLAccMappingListEntity InternalUpdateExistingDetails(RulesTablesSAPGLAccMappingListEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(RulesTablesSAPGLAccMappingListEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
    #endregion

    #region Rules Tables Plaform Maintenance
    public class RulesTablesPlatformMaintenanceController : GridController<RulesTablesPlatformMaintenanceEntity, RulesTablesPlatformMaintenanceGridModel>
    {
        private readonly IBLRulesTablesPlatformMaintenance _BLLogicClass;

        public RulesTablesPlatformMaintenanceController(IBLRulesTablesPlatformMaintenance blRulesTablesPlatformMaintenance)
        {
            _BLLogicClass = blRulesTablesPlatformMaintenance;
        }

        protected override List<RulesTablesPlatformMaintenanceGridModel> GridSearch(RulesTablesPlatformMaintenanceEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesPlatformMaintenanceEntity GetRecordDetail(RulesTablesPlatformMaintenanceEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesTablesPlatformMaintenanceEntity InternalUpdateExistingDetails(RulesTablesPlatformMaintenanceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion

    #region Rules Tables Plaform Subscriber Maintenance
    public class RulesTablesPlatformSubscriberMaintenanceController : GridController<RulesTablesPlatformSubscriberMaintenanceEntity, RulesTablesPlatformSubscriberMaintenanceGridModel>
    {
        private readonly IBLRulesTablesPlatformSubscriberMaintenance _BLLogicClass;

        public RulesTablesPlatformSubscriberMaintenanceController(IBLRulesTablesPlatformSubscriberMaintenance blRulesTablesPlatformSubscriberMaintenance)
        {
            _BLLogicClass = blRulesTablesPlatformSubscriberMaintenance;
        }

        protected override List<RulesTablesPlatformSubscriberMaintenanceGridModel> GridSearch(RulesTablesPlatformSubscriberMaintenanceEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override RulesTablesPlatformSubscriberMaintenanceEntity GetRecordDetail(RulesTablesPlatformSubscriberMaintenanceEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override RulesTablesPlatformSubscriberMaintenanceEntity InternalUpdateExistingDetails(RulesTablesPlatformSubscriberMaintenanceEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }
    }
    #endregion 
}