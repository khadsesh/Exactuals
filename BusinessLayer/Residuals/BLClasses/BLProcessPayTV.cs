using BusinessLayer.Common;
using BusinessLayer.Residuals.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ResidualsEntities;
using DataAccessLayer.Residuals.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.Residuals.BLClasses
{
    #region Process PayTV Maintenance
    public class BLProcessPayTV : IBLProcessPayTV
    {
        private readonly IProcessPayTVRepository _ProcessPayTVRepo;
        private readonly IProcessPayTVDetailRepository _ProcessPayTVDetailRepo;
        private readonly IProcessPayTVUpdateRepository _ProcessPayTVUpdateRepo;

        public BLProcessPayTV
            (IProcessPayTVRepository ProcessPayTVRepo, IProcessPayTVDetailRepository ProcessPayTVDetailRepo, IProcessPayTVUpdateRepository ProcessPayTVUpdateRepo)
        {
            _ProcessPayTVRepo = ProcessPayTVRepo;
            _ProcessPayTVDetailRepo = ProcessPayTVDetailRepo;
            _ProcessPayTVUpdateRepo = ProcessPayTVUpdateRepo;
        }

        public List<ProcessPayTVEntity> GetRecordList(ProcessPayTVEntity searchContext, ExceptionMessage message)
        {
            return _ProcessPayTVRepo.GetSPData(new { @Pdisplay_mode = searchContext.DisplayOption }, false, message).EntityList;
        }

        public ProcessPayTVEntity GetRecordDetail(ProcessPayTVEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<ProcessPayTVEntity> ModelData = _ProcessPayTVDetailRepo.GetSPData(new { @Pexhibition_ptv_id = searchContext.ExhibitionPayTVId }, false, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public ProcessPayTVEntity Update(ProcessPayTVEntity updateEntity, ExceptionMessage message)
        {
            return _ProcessPayTVUpdateRepo.SaveUpdateDeleteSPData(new { @Pexhibition_ptv_id = updateEntity.ExhibitionPayTVId, @Pwga_complete_ind = updateEntity.WGACompleteIndicator == true ? 1 : 0, @Pdga_complete_ind = updateEntity.DGACompleteIndicator == true ? 1 : 0 }, false, message).Entity;
        }
    }
    #endregion

    #region Process PayTV Subscriber Maintenance
    public class BLProcessPayTVSubscriber : IBLProcessPayTVSubscriber
    {
        private readonly IProcessPayTVSubscriberRepository _ProcessPayTVSubscriberRepo;
        private readonly IProcessPayTVSubscriberDetailRepository _ProcessPayTVSubscriberDetailRepo;
        private readonly IProcessPayTVSubscriberAUDRepository _ProcessPayTVSubscriberAUDRepo;
        private readonly IProcessPayTVSubscriberExtractRepository _ProcessPayTVSubscriberExtractRepo;

        public BLProcessPayTVSubscriber
            (IProcessPayTVSubscriberRepository ProcessPayTVSubscriberRepo, IProcessPayTVSubscriberDetailRepository ProcessPayTVSubscriberDetailRepo, IProcessPayTVSubscriberAUDRepository ProcessPayTVSubscriberAUDRepo, IProcessPayTVSubscriberExtractRepository ProcessPayTVSubscriberExtractRepo)
        {
            _ProcessPayTVSubscriberRepo = ProcessPayTVSubscriberRepo;
            _ProcessPayTVSubscriberDetailRepo = ProcessPayTVSubscriberDetailRepo;
            _ProcessPayTVSubscriberAUDRepo = ProcessPayTVSubscriberAUDRepo;
            _ProcessPayTVSubscriberExtractRepo = ProcessPayTVSubscriberExtractRepo;
        }

        public List<ProcessPayTVSubscriberEntity> GetRecordList(ProcessPayTVSubscriberEntity searchContext, ExceptionMessage message)
        {
            List<ProcessPayTVSubscriberEntity> objData = new List<ProcessPayTVSubscriberEntity>();
            var dsData = _ProcessPayTVSubscriberRepo.GetSPDataSet(new { @mode = searchContext.Mode }, false, message);
            objData.Add(new ProcessPayTVSubscriberEntity());
            if (dsData != null && dsData.Entity.Tables.Count != 0)
            {                
                DataTable outputTable = new DataTable();
                outputTable = dsData.Entity.Tables[0];
                if (searchContext.Mode == "R")
                {
                    foreach (DataColumn column in dsData.Entity.Tables[0].Rows)
                        outputTable.Rows.Add(Convert.ToString(column.ColumnName));
                }
                objData[0].FormatDynamicData = outputTable;
            }
            return objData;
        }

        public ProcessPayTVSubscriberEntity GetRecordDetail(ProcessPayTVSubscriberEntity searchContext, ExceptionMessage message)
        {
            ProcessPayTVSubscriberEntity ModelData = new ProcessPayTVSubscriberEntity();
            ModelData.ProcessPayTVSubscriberDetail = _ProcessPayTVSubscriberDetailRepo.GetSPData(new { @Pday_id = searchContext.DayId }, false, message).EntityList;
            return ModelData;
        }

        public ProcessPayTVSubscriberEntity AddUpdate(ProcessPayTVSubscriberEntity updateEntity, ExceptionMessage message)
        {
            return (updateEntity.Mode == "Extract" ? _ProcessPayTVSubscriberExtractRepo.SaveUpdateDeleteSPData(new { @Pdatabase = DBNull.Value, @Puser_id = updateEntity.UserId.ToDatabaseValue() }, false, message).Entity : _ProcessPayTVSubscriberAUDRepo.SaveUpdateDeleteSPData(new { @pday_id = updateEntity.DayId, @pmin_rows_str = updateEntity.SubscriberDetail.ToDatabaseValue() }, false, message).Entity);
        }
    }
    #endregion
}