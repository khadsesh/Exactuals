using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLSchedulingSuspendedSource : IBLSchedulingSuspendedSource
    {
        private readonly ISchedulingSuspendedSourceRepository _SchedulingSuspendedSourceRepo;
        private readonly ISchedulingSuspendedSourceDetailRepository _SchedulingSuspendedSourceDetailRepo;
        private readonly ISchedulingSuspendedStatusRepository _SchedulingSuspendedStatusRepo;
        private readonly ISchedulingSuspendedFieldSourceColumnRepository _SchedulingSuspendedFieldSourceColumnRepo;
        #region Column Keys
        private const string Amount = "amt";
        private const string ErrorCode = "errcd";
        private const string ErrorDescription = "Err_desc";
        #endregion
        public BLSchedulingSuspendedSource(
        ISchedulingSuspendedSourceRepository SchedulingSuspendedSourceRepo,
        ISchedulingSuspendedSourceDetailRepository SchedulingSuspendedSourceDetailRepo,
        ISchedulingSuspendedStatusRepository SchedulingSuspendedStatusRepo,
        ISchedulingSuspendedFieldSourceColumnRepository SchedulingSuspendedFieldSourceColumnRepo
            )
        {
            _SchedulingSuspendedSourceRepo = SchedulingSuspendedSourceRepo;
            _SchedulingSuspendedSourceDetailRepo = SchedulingSuspendedSourceDetailRepo;
            _SchedulingSuspendedStatusRepo = SchedulingSuspendedStatusRepo;
            _SchedulingSuspendedFieldSourceColumnRepo = SchedulingSuspendedFieldSourceColumnRepo;
        }
        private List<FieldSourceColumnListEntity> GetFieldSourceColumnList(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message)
        {
            object InputParams = new
            {
                @Psource_cd = schedulingSuspendedSourceEntity.SourceCode,
                @PAllCol = schedulingSuspendedSourceEntity.AllColumn,
                @PDebug = DBNull.Value
            };
            return _SchedulingSuspendedFieldSourceColumnRepo.GetSPData(InputParams, message).EntityList;
        }

        public List<SchedulingSuspendedSourceGridModel> GetSchedulingSuspendedSource(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message)
        {
            object InputParams = new
            {
                @Psource_schedule_id = schedulingSuspendedSourceEntity.SourceScheduleId,
                @Pdelete_ind = Convert.ToInt32(Convert.ToBoolean(schedulingSuspendedSourceEntity.DeleteIndicator)),
                @PDir = schedulingSuspendedSourceEntity.Direction,
                @PSortColumnName = schedulingSuspendedSourceEntity.SortColumnName,
                @POld_SortColumnValue = schedulingSuspendedSourceEntity.OldSortColumnValue,
                @POld_error_id = schedulingSuspendedSourceEntity.OldErrorId,
                @PDebug = DBNull.Value
            };
            return _SchedulingSuspendedSourceRepo.GetSPData(InputParams, message).EntityList;
        }

        public SchedulingSuspendedSourceEntity GetSchedulingSuspendedSourceDetail(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message)
        {
            var ModelData = _SchedulingSuspendedSourceDetailRepo.GetSPDataSet(new{ @Perror_id = schedulingSuspendedSourceEntity.SuspendId}, true, message);
            var lstDictionary = ModelData.Entity.GetDataDictionary();
            var dictionary = lstDictionary[0];
            var lstKey = dictionary.Keys.AsEnumerable().ToList();
            List<FieldSourceColumnListEntity> lstFields = GetFieldSourceColumnList(
             new SchedulingSuspendedSourceEntity { SourceCode = schedulingSuspendedSourceEntity.SourceCode, AllColumn = BusinessUtilities.AllColumn }, message);
            schedulingSuspendedSourceEntity.Amount = Convert.ToDecimal(dictionary[Amount]);
            schedulingSuspendedSourceEntity.ErrorCode = dictionary[ErrorCode];
            schedulingSuspendedSourceEntity.ErrorDescription = dictionary[ErrorDescription];
            var result = (from field in lstFields
                          join key in lstKey
                          on field.ColumnHeading.ToLower() equals key.ToLower()
                          select new FieldSourceColumnListEntity
                          {
                              ColumnHeading = field.ColumnHeading,
                              EffectiveDate = field.EffectiveDate,
                              SequenceNumber = field.SequenceNumber,
                              Fieldlength = field.Fieldlength,
                              FieldValue = dictionary[key]
                          }).ToList();

            schedulingSuspendedSourceEntity.FieldSourceColumnListEntity = result;
            return schedulingSuspendedSourceEntity;
        }

        public SuspendedStatusEntity GetSuspendedStatus(SchedulingSuspendedSourceEntity schedulingSuspendedSourceEntity, ExceptionMessage message)
        {
            object objParams = new
            {
                @Psource_schedule_id = schedulingSuspendedSourceEntity.SourceScheduleId,
                @Pdelete_ind = Convert.ToInt32(Convert.ToBoolean(schedulingSuspendedSourceEntity.DeleteIndicator))
            };

            MainViewModel<SuspendedStatusEntity> ModelData = _SchedulingSuspendedStatusRepo.GetSPData(objParams, message);
            return ModelData.EntityList.Count > 0 ? ModelData.EntityList[0] : null;
        }
    }
}