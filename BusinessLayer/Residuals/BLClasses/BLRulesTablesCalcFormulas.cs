using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Tables Calc Formulas
    public class BLRulesTablesCalcFormulas : IBLRulesTablesCalcFormulas
    {
        private readonly IRulesTablesCalcFormulasListRepository _RulesTablesCalcFormulasListRepo;
        private readonly IRulesTablesCalcFormulasDetailRepository _RulesTablesCalcFormulasDetailRepo;
        private readonly IRulesTablesCalcFormulasAUDRepository _RulesTablesCalcFormulasAUDRepo;
        private readonly IRulesTablesCalcFormulasGuildListRepository _RulesTablesCalcFormulasGuildListRepo;
        private readonly IRulesTablesCalcFormulasMarketListRepository _RulesTablesCalcFormulasMarketListRepo;

        public BLRulesTablesCalcFormulas(IRulesTablesCalcFormulasListRepository RulesTablesCalcFormulasListRepo, IRulesTablesCalcFormulasDetailRepository RulesTablesCalcFormulasDetailRepo,
            IRulesTablesCalcFormulasAUDRepository RulesTablesCalcFormulasAUDRepo, IRulesTablesCalcFormulasGuildListRepository RulesTablesCalcFormulasGuildListRepo,
            IRulesTablesCalcFormulasMarketListRepository RulesTablesCalcFormulasMarketListRepo)
        {
            _RulesTablesCalcFormulasListRepo = RulesTablesCalcFormulasListRepo;
            _RulesTablesCalcFormulasDetailRepo = RulesTablesCalcFormulasDetailRepo;
            _RulesTablesCalcFormulasAUDRepo = RulesTablesCalcFormulasAUDRepo;
            _RulesTablesCalcFormulasGuildListRepo = RulesTablesCalcFormulasGuildListRepo;
            _RulesTablesCalcFormulasMarketListRepo = RulesTablesCalcFormulasMarketListRepo;
        }

        public List<RulesTablesCalcFormulasGridModel> GetRecordList(RulesTablesCalcFormulasEntity searchContext, ExceptionMessage message)
        {
            List<RulesTablesCalcFormulasGridModel> objData = new List<RulesTablesCalcFormulasGridModel>();
            var gridHeader = _RulesTablesCalcFormulasListRepo.GetSPDataSet(new { @mode = 'C' }, false, message);
            var gridData = _RulesTablesCalcFormulasListRepo.GetSPDataSet(new { @mode = 'R' }, false, message);
            objData.Add(new RulesTablesCalcFormulasGridModel());
            objData[0].FormatDynamicData = new List<object>();
            if (gridHeader != null && gridHeader.Entity.Tables.Count != 0)
                objData[0].FormatDynamicData.Add(gridHeader.Entity.Tables[0]);
            if (gridData != null && gridData.Entity.Tables.Count != 0)
                objData[0].FormatDynamicData.Add(gridData.Entity.Tables[0]);
            return objData;
        }

        public RulesTablesCalcFormulasEntity GetRecordDetail(RulesTablesCalcFormulasEntity searchContext, ExceptionMessage message)
        {
            RulesTablesCalcFormulasEntity ModelData = new RulesTablesCalcFormulasEntity();
            switch (searchContext.Mode)
            {
                case "CalcFormulasDetail":
                    MainViewModel<RulesTablesCalcFormulasEntity> RulesTablesCalcFormulasDetailEntity = _RulesTablesCalcFormulasDetailRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message);
                    ModelData = RulesTablesCalcFormulasDetailEntity.EntityList != null ? RulesTablesCalcFormulasDetailEntity.EntityList.FirstOrDefault() : null;
                    ModelData.RulesTablesCalcFormulasGuildListEntity = _RulesTablesCalcFormulasGuildListRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message).EntityList;
                    ModelData.RulesTablesCalcFormulasMarketListEntity = _RulesTablesCalcFormulasMarketListRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message).EntityList;
                    break;
                case "GuildList":
                    MainViewModel<RulesTablesCalcFormulasGuildEntity> RulesTablesCalcFormulasGuildListEntity = _RulesTablesCalcFormulasGuildListRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message);
                    ModelData.RulesTablesCalcFormulasGuildListEntity = RulesTablesCalcFormulasGuildListEntity.EntityList;
                    break;
                case "MarketList":
                    MainViewModel<RulesTablesCalcFormulasMarketEntity> RulesTablesCalcFormulasMarketListEntity = _RulesTablesCalcFormulasMarketListRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message);
                    ModelData.RulesTablesCalcFormulasMarketListEntity = RulesTablesCalcFormulasMarketListEntity.EntityList;
                    break;
                default:
                    break;
            }
            return ModelData;
        }

        public void Add(RulesTablesCalcFormulasEntity addEntity, ExceptionMessage message)
        {
            _RulesTablesCalcFormulasAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public RulesTablesCalcFormulasEntity Update(RulesTablesCalcFormulasEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTablesCalcFormulasAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public RulesTablesCalcFormulasEntity Delete(RulesTablesCalcFormulasEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesTablesCalcFormulasAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(RulesTablesCalcFormulasEntity entity, char action)
        {
            return new
            {
                @Pformula_cd = entity.FormulaCode.ToDatabaseValue(),
                @Pformula_desc = entity.FormulaDescription.ToDatabaseValue(),
                @Pformula_type_cd = entity.FormulaTypeCode.ToDatabaseValue(),
                @Prevenue_based_ind = entity.RevenueBasedIndicator == true ? 1 : 0,
                @Pusage_based_ind = entity.UsageBasedIndicator == true ? 1 : 0,
                @Pcalc_type_cd = entity.CalcType.ToDatabaseValue(),
                @Pagg_mkt_ind = entity.AggregateMarketIndicator == true ? 1 : 0,
                @Pguild_str = entity.GuildString.ToDatabaseValue(),
                @Pmatrix_str = entity.MatrixString.ToDatabaseValue(),
                @PAction = action
            };
        }
    }

    public class BLRulesTablesCalcFormulasMarketMatrix : IBLRulesTablesCalcFormulasMarketMatrix
    {
        private readonly IRulesTablesCalcFormulasMarketMatrixListRepository _RulesTablesCalcFormulasMarketMatrixListRepo;

        public BLRulesTablesCalcFormulasMarketMatrix(IRulesTablesCalcFormulasMarketMatrixListRepository RulesTablesCalcFormulasMarketMatrixListRepo)
        {
            _RulesTablesCalcFormulasMarketMatrixListRepo = RulesTablesCalcFormulasMarketMatrixListRepo;
        }

        public List<RulesTablesCalcFormulasMarketEntity> GetRecordList(RulesTablesCalcFormulasMarketEntity searchContext, ExceptionMessage message)
        {
            return _RulesTablesCalcFormulasMarketMatrixListRepo.GetSPData(new { @Pformula_cd = searchContext.FormulaCode }, message).EntityList;
        }
    }
    #endregion

    #region Time Slot Conversion
    public class BLRulesTablesTimeSlotConversion : IBLRulesTablesTimeSlotConversion
    {
        private readonly IRulesTablesTimeSlotConversionListRepository _RulesTablesTimeSlotConversionListRepo;
        private readonly IRulesTablesTimeSlotConversionDetailRepository _RulesTablesTimeSlotConversionDetailRepo;
        private readonly IRulesTablesTimeSlotConversionAUDRepository _RulesTablesTimeSlotConversionAUDRepo;

        public BLRulesTablesTimeSlotConversion(IRulesTablesTimeSlotConversionListRepository RulesTablesTimeSlotConversionListRepo, IRulesTablesTimeSlotConversionDetailRepository RulesTablesTimeSlotConversionDetailRepo,
            IRulesTablesTimeSlotConversionAUDRepository RulesTablesTimeSlotConversionAUDRepo)
        {
            _RulesTablesTimeSlotConversionListRepo = RulesTablesTimeSlotConversionListRepo;
            _RulesTablesTimeSlotConversionDetailRepo = RulesTablesTimeSlotConversionDetailRepo;
            _RulesTablesTimeSlotConversionAUDRepo = RulesTablesTimeSlotConversionAUDRepo;
        }

        public List<RulesTablesTimeSlotConversionEntity> GetRecordList(RulesTablesTimeSlotConversionEntity searchContext, ExceptionMessage message)
        {
            return _RulesTablesTimeSlotConversionListRepo.GetSPData(new { }, message).EntityList;
        }

        public RulesTablesTimeSlotConversionEntity GetRecordDetail(RulesTablesTimeSlotConversionEntity searchContext, ExceptionMessage message)
        {
            RulesTablesTimeSlotConversionEntity ModelData = new RulesTablesTimeSlotConversionEntity();
            MainViewModel<RulesTablesTimeSlotConversionEntity> RulesTablesTimeSlotConversionDetailEntity = _RulesTablesTimeSlotConversionDetailRepo.GetSPData(new { @Pproduct_length_cd = searchContext.ProductLengthCode }, message);
            ModelData = RulesTablesTimeSlotConversionDetailEntity.EntityList != null ? RulesTablesTimeSlotConversionDetailEntity.EntityList.FirstOrDefault() : null;
            return ModelData;
        }

        public void Add(RulesTablesTimeSlotConversionEntity addEntity, ExceptionMessage message)
        {
            _RulesTablesTimeSlotConversionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(addEntity, BusinessUtilities.Add), message);
        }

        public RulesTablesTimeSlotConversionEntity Update(RulesTablesTimeSlotConversionEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTablesTimeSlotConversionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), message).Entity;
        }

        public RulesTablesTimeSlotConversionEntity Delete(RulesTablesTimeSlotConversionEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesTablesTimeSlotConversionAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), message).Entity;
        }

        private object SetSaveUpdateParams(RulesTablesTimeSlotConversionEntity entity, char action)
        {
            return new
            {
                @Pproduct_length_cd = entity.ProductLengthCode,
                @Prun_time = entity.RunTime,
                @Paction = action,
            };
        }
    }
    #endregion

    #region Allocation Base List
    public class BLRulesTablesAllocationBaseList : IBLRulesTablesAllocationBaseList
    {
        private readonly IRulesTablesAllocationBaseListRepository _RulesTablesAllocationBaseListRepo;
        private readonly IRulesTablesAllocationBaseAUDRepository _RulesTablesAllocationBaseAUDRepo;

        public BLRulesTablesAllocationBaseList(IRulesTablesAllocationBaseListRepository RulesTablesAllocationBaseListRepo, IRulesTablesAllocationBaseAUDRepository RulesTablesAllocationBaseAUDRepo)
        {
            _RulesTablesAllocationBaseListRepo = RulesTablesAllocationBaseListRepo;
            _RulesTablesAllocationBaseAUDRepo = RulesTablesAllocationBaseAUDRepo;
        }

        public List<RulesTablesAllocationBaseEntity> GetRecordList(RulesTablesAllocationBaseListEntity searchContext, ExceptionMessage message)
        {
            return _RulesTablesAllocationBaseListRepo.GetSPData(new { @Pproduct_id = searchContext.ProductId }, message).EntityList;
        }

        public RulesTablesAllocationBaseListEntity Update(RulesTablesAllocationBaseListEntity updateEntity, ExceptionMessage message)
        {
            object objparamsTemp = null;
            DataTable dt = new DataTable();
            dt.Columns.Add("product_id", typeof(int));
            dt.Columns.Add("r2m_cd", typeof(string));
            dt.Columns.Add("alloc_base_cd", typeof(int));
            foreach (RulesTablesAllocationBaseEntity record in updateEntity.RulesTablesAllocationBaseEntityList)
            {
                dt.Rows.Add(record.ProductId, record.R2MCode, record.AllocationBaseCode);
            }
            objparamsTemp = new { @dtAllocationBaseTable = dt };
            return _RulesTablesAllocationBaseAUDRepo.SaveUpdateDeleteSPData(objparamsTemp, false, SPParamType.Structured, message).Entity;
        }
    }
    #endregion

    #region SAP Market Format Mapping List
    public class BLRulesTablesSAPMktFmtMapping : IBLRulesTablesSAPMktFmtMapping
    {
        private readonly IRulesTablesSAPMktFmtMappingListRepository _RulesTablesSAPMktFmtMappingListRepo;
        private readonly IRulesTablesSAPMktFmtMappingAUDRepository _RulesTablesSAPMktFmtMappingAUDRepo;

        public BLRulesTablesSAPMktFmtMapping(IRulesTablesSAPMktFmtMappingListRepository RulesTablesSAPMktFmtMappingListRepo, IRulesTablesSAPMktFmtMappingAUDRepository RulesTablesSAPMktFmtMappingAUDRepo)
        {
            _RulesTablesSAPMktFmtMappingListRepo = RulesTablesSAPMktFmtMappingListRepo;
            _RulesTablesSAPMktFmtMappingAUDRepo = RulesTablesSAPMktFmtMappingAUDRepo;
        }

        public List<RulesTablesSAPMktFmtMappingEntity> GetRecordList(RulesTablesSAPMktFmtMappingListEntity searchContext, ExceptionMessage message)
        {
            return _RulesTablesSAPMktFmtMappingListRepo.GetSPData(new { }, message).EntityList;
        }

        public RulesTablesSAPMktFmtMappingListEntity Update(RulesTablesSAPMktFmtMappingListEntity updateEntity, ExceptionMessage message)
        {

            return _RulesTablesSAPMktFmtMappingAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), false, SPParamType.Structured, message).Entity;
        }

        public RulesTablesSAPMktFmtMappingListEntity Delete(RulesTablesSAPMktFmtMappingListEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesTablesSAPMktFmtMappingAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, SPParamType.Structured, message).Entity;
        }

        private object SetSaveUpdateParams(RulesTablesSAPMktFmtMappingListEntity entity, char action)
        {
            DataTable dtable = new DataTable();
            dtable.Columns.Add("xref_id", typeof(int));
            dtable.Columns.Add("r2m_group_cd", typeof(string));
            dtable.Columns.Add("format_cd", typeof(string));
            dtable.Columns.Add("market_cd", typeof(string));
            dtable.Columns.Add("isDelete", typeof(int));
            foreach (RulesTablesSAPMktFmtMappingEntity record in entity.RulesTablesSAPMktFmtMappingEntityList)
            {
                dtable.Rows.Add(record.XrefId, record.MarketGroupCode, record.FormatCode, record.MarketCode, record.DeleteIndicator == true ? 1 : 0);
            }
            return new { @mode = action, @dt = dtable };
        }
    }
    #endregion

    #region SAP GL Account Mapping List
    public class BLRulesTablesSAPGLAccMapping : IBLRulesTablesSAPGLAccMapping
    {
        private readonly IRulesTablesSAPGLAccMktMappingListRepository _RulesTablesSAPGLAccMktMappingListRepo;
        private readonly IRulesTablesSAPGLAccMktMappingAUDRepository _RulesTablesSAPGLAccMktMappingAUDRepo;

        public BLRulesTablesSAPGLAccMapping(IRulesTablesSAPGLAccMktMappingListRepository RulesTablesSAPGLAccMktMappingListRepo, IRulesTablesSAPGLAccMktMappingAUDRepository RulesTablesSAPGLAccMktMappingAUDRepo)
        {
            _RulesTablesSAPGLAccMktMappingListRepo = RulesTablesSAPGLAccMktMappingListRepo;
            _RulesTablesSAPGLAccMktMappingAUDRepo = RulesTablesSAPGLAccMktMappingAUDRepo;
        }

        public List<RulesTablesSAPGLAccMappingEntity> GetRecordList(RulesTablesSAPGLAccMappingListEntity searchContext, ExceptionMessage message)
        {
            return _RulesTablesSAPGLAccMktMappingListRepo.GetSPData(new { }, message).EntityList;
        }

        public RulesTablesSAPGLAccMappingListEntity Update(RulesTablesSAPGLAccMappingListEntity updateEntity, ExceptionMessage message)
        {
            return _RulesTablesSAPGLAccMktMappingAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), false, SPParamType.Structured, message).Entity;
        }

        public RulesTablesSAPGLAccMappingListEntity Delete(RulesTablesSAPGLAccMappingListEntity deleteEntity, ExceptionMessage message)
        {
            return _RulesTablesSAPGLAccMktMappingAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete), false, SPParamType.Structured, message).Entity;
        }

        private object SetSaveUpdateParams(RulesTablesSAPGLAccMappingListEntity entity, char action)
        {
            DataTable dtable = new DataTable();
            dtable.Columns.Add("xref_id", typeof(int));
            dtable.Columns.Add("account", typeof(string));
            dtable.Columns.Add("internal_order", typeof(string));
            dtable.Columns.Add("guild_stk_role_id", typeof(string));
            dtable.Columns.Add("isDelete", typeof(int));
            foreach (RulesTablesSAPGLAccMappingEntity record in entity.RulesTablesSAPGLAccMappingEntityList)
            {
                dtable.Rows.Add(record.XrefId, record.Account, record.InternalOrder, record.GuildStakeRoleId, record.DeleteIndicator == true ? 1 : 0);
            }
            return new { @mode = action, @dt = dtable };
        }
    }
    #endregion

    #region Rules Tables Platform Maintenance
    public class BLRulesTablesPlatformMaintenance : IBLRulesTablesPlatformMaintenance
    {
        private readonly IRulesTablesPlatformMaintenanceRepository _RulesTablesPlatformMaintenanceRepo;
        private readonly IRulesTablesPlatformMaintenanceAUDRepository _RulesTablesPlatformMaintenanceAUDRepo;

        public BLRulesTablesPlatformMaintenance(IRulesTablesPlatformMaintenanceRepository RulesTablesPlatformMaintenanceRepo, IRulesTablesPlatformMaintenanceAUDRepository RulesTablesPlatformMaintenanceAUDRepo)
        {
            _RulesTablesPlatformMaintenanceRepo = RulesTablesPlatformMaintenanceRepo;
            _RulesTablesPlatformMaintenanceAUDRepo = RulesTablesPlatformMaintenanceAUDRepo;
        }

        public List<RulesTablesPlatformMaintenanceGridModel> GetRecordList(RulesTablesPlatformMaintenanceEntity searchModel, ExceptionMessage message)
        {
            return _RulesTablesPlatformMaintenanceRepo.GetSPData(new { @Pmode = searchModel.Mode }, false, message).EntityList;
        }

        public RulesTablesPlatformMaintenanceEntity Update(RulesTablesPlatformMaintenanceEntity entity, ExceptionMessage message)
        {
            RulesTablesPlatformMaintenanceEntity ModelData = new RulesTablesPlatformMaintenanceEntity();
            message.OutParam = SaveRecords(entity, message);
            return ModelData;
        }

        private List<RulesTablesPlatformMaintenanceGridModel> SaveRecords(RulesTablesPlatformMaintenanceEntity entity, ExceptionMessage message)
        {
            List<RulesTablesPlatformMaintenanceGridModel> errorList = new List<RulesTablesPlatformMaintenanceGridModel>();
            ExceptionMessage exceptionMessage;
            StringBuilder errorMsg;

            foreach (RulesTablesPlatformMaintenanceGridModel obj in entity.RulesTablesPlatformMaintenanceList)
            {
                errorMsg = new StringBuilder();
                exceptionMessage = new ExceptionMessage();
                if (obj.PlatformName == null)
                    errorMsg.Append("Platform Name can not be blank");
                exceptionMessage.UserIdentity = message.UserIdentity;
                try
                {
                    if (!(errorMsg.Length > 0))
                        _RulesTablesPlatformMaintenanceAUDRepo.SaveUpdateDeleteSPData(SetParams(obj), false, exceptionMessage);
                }
                catch
                {
                    for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                        errorMsg.Append(exceptionMessage.UserMessages[i]);
                }
                finally
                {
                    if (errorMsg.ToString().Length > 0)
                    {
                        obj.Error = errorMsg.ToString();
                        errorList.Add(obj);
                    }
                }
            }

            List<RulesTablesPlatformMaintenanceGridModel> platformMaintenance = GetRecordList(entity, message);
            if (platformMaintenance.Count > 0)
            {
                errorList.ForEach(item =>
                {
                    if (item.PlatformId != null)
                        platformMaintenance = platformMaintenance.Select(r => { if (r.PlatformId == item.PlatformId) { r = item; } return r; }).ToList();
                    else if (!item.DeleteIndicator)
                        platformMaintenance.Add(item);
                });
            }
            else
                platformMaintenance = errorList.Where(item => item.DeleteIndicator == false).ToList();
            return platformMaintenance;
        }

        private object SetParams(RulesTablesPlatformMaintenanceGridModel entity)
        {
            return new
            {
                @Pplatform_id = entity.PlatformId,
                @Pplatform_name = entity.PlatformName,
                @PisDeleted = entity.DeleteIndicator ? 1 : 0
            };
        }
    }
    #endregion

    #region Rules Tables Platform Subscriber Maintenance
    public class BLRulesTablesPlatformSubscriberMaintenance : IBLRulesTablesPlatformSubscriberMaintenance
    {
        private readonly IRulesTablesPlatformSubscriberMaintenanceRepository _RulesTablesPlatformSubscriberMaintenanceRepo;
        private readonly IRulesTablesPlatformSubscriberMaintenanceAUDRepository _RulesTablesPlatformSubscriberMaintenanceAUDRepo;

        public BLRulesTablesPlatformSubscriberMaintenance(IRulesTablesPlatformSubscriberMaintenanceRepository RulesTablesPlatformSubscriberMaintenanceRepo, IRulesTablesPlatformSubscriberMaintenanceAUDRepository RulesTablesPlatformSubscriberMaintenanceAUDRepo)
        {
            _RulesTablesPlatformSubscriberMaintenanceRepo = RulesTablesPlatformSubscriberMaintenanceRepo;
            _RulesTablesPlatformSubscriberMaintenanceAUDRepo = RulesTablesPlatformSubscriberMaintenanceAUDRepo;
        }

        public List<RulesTablesPlatformSubscriberMaintenanceGridModel> GetRecordList(RulesTablesPlatformSubscriberMaintenanceEntity searchModel, ExceptionMessage message)
        {
            return _RulesTablesPlatformSubscriberMaintenanceRepo.GetSPData(new { @Pmode = searchModel.Mode }, false, message).EntityList;
        }

        public RulesTablesPlatformSubscriberMaintenanceEntity Update(RulesTablesPlatformSubscriberMaintenanceEntity entity, ExceptionMessage message)
        {
            RulesTablesPlatformSubscriberMaintenanceEntity ModelData = new RulesTablesPlatformSubscriberMaintenanceEntity();
            message.OutParam = SaveRecords(entity, message);
            return ModelData;
        }

        private List<RulesTablesPlatformSubscriberMaintenanceGridModel> SaveRecords(RulesTablesPlatformSubscriberMaintenanceEntity entity, ExceptionMessage message)
        {
            List<RulesTablesPlatformSubscriberMaintenanceGridModel> errorList = new List<RulesTablesPlatformSubscriberMaintenanceGridModel>();
            ExceptionMessage exceptionMessage;
            StringBuilder errorMsg;

            foreach (RulesTablesPlatformSubscriberMaintenanceGridModel obj in entity.RulesTablesPlatformSubscriberMaintenanceList)
            {
                errorMsg = new StringBuilder();
                exceptionMessage = new ExceptionMessage();
                if (obj.PlatformName == null)
                    errorMsg.Append("Platform Name can not be blank");
                if (obj.R2MGroupCode == null)
                    errorMsg.Append("R2MGroupCode can not be blank");
                if (obj.EffectiveDate == null)
                    errorMsg.Append("Effective Date can not be blank");
                if (obj.SubscriberCount == null)
                    errorMsg.Append("Subscriber Count can not be blank");
                exceptionMessage.UserIdentity = message.UserIdentity;
                try
                {
                    if (!(errorMsg.Length > 0))
                        _RulesTablesPlatformSubscriberMaintenanceAUDRepo.SaveUpdateDeleteSPData(SetParams(obj), false, exceptionMessage);
                }
                catch
                {
                    for (int i = 0; i < exceptionMessage.UserMessages.Count - 1; i++)
                        errorMsg.Append(exceptionMessage.UserMessages[i]);
                }
                finally
                {
                    if (errorMsg.ToString().Length > 0)
                    {
                        obj.Error = errorMsg.ToString();
                        errorList.Add(obj);
                    }
                }
            }
            List<RulesTablesPlatformSubscriberMaintenanceGridModel> platformSubscriberMaintenance = GetRecordList(entity, message);
            if (platformSubscriberMaintenance.Count > 0)
            {
                errorList.ForEach(item =>
                {
                    if (item.PlatformsubscribercountId != null)
                        platformSubscriberMaintenance = platformSubscriberMaintenance.Select(r => { if (r.PlatformId == item.PlatformId) { r = item; } return r; }).ToList();
                    else if (!item.DeleteIndicator)
                        platformSubscriberMaintenance.Add(item);
                });
            }
            else
                platformSubscriberMaintenance = errorList.Where(item => item.DeleteIndicator == false).ToList();
            return platformSubscriberMaintenance;
        }

        private object SetParams(RulesTablesPlatformSubscriberMaintenanceGridModel entity)
        {
            return new
            {
                @Pplatform_subscriber_count_id = entity.PlatformsubscribercountId,
                @Pplatform_id = entity.PlatformId,
                @Pr2m_group_cd = entity.R2MGroupCode,
                @Peff_dt = entity.EffectiveDate,
                @Psubscriber_count = entity.SubscriberCount,
                @PisDeleted = entity.DeleteIndicator ? 1 : 0
            };
        }
    }
    #endregion
}