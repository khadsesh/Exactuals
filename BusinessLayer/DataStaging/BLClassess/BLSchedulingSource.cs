using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    #region SchedulingSource
    public class BLSchedulingSource : IBLSchedulingSource
    {
        private readonly ISchedulingSourceRepository _SchedulingSourceRepository;
        private readonly ISchedulingSourceDetailRepository _SchedulingSourceDetailRepository;
        private readonly ISchedulingSourceAUDRepository _ISchedulingSourceAUDRepository;

        public BLSchedulingSource(ISchedulingSourceRepository SchedulingSourceRepo, ISchedulingSourceDetailRepository SchedulingSourceDetailRepo,
            ISchedulingSourceAUDRepository SchedulingSourceAUDRepo)
        {
            _SchedulingSourceRepository = SchedulingSourceRepo;
            _SchedulingSourceDetailRepository = SchedulingSourceDetailRepo;
            _ISchedulingSourceAUDRepository = SchedulingSourceAUDRepo;
        }

        public List<SchedulingSourceGridModel> GetRecordList(SchedulingSourceDetails searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psrc_cd = searchContext.SourceCode,
                @Psrc_type_cd = searchContext.SourceTypeCode == 0 ? null : searchContext.SourceTypeCode,
                @Psrc_freq_cd = searchContext.FrequencyCode == 0 ? null : searchContext.FrequencyCode,
            };
            return _SchedulingSourceRepository.GetSPData(objparams, message).EntityList;
        }

        public SchedulingSourceDetails GetRecordDetail(SchedulingSourceDetails searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Psourcecode = searchContext.SourceCode
            };
            MainViewModel<SchedulingSourceDetails> ModelData = _SchedulingSourceDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SchedulingSourceDetails updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _ISchedulingSourceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingSourceDetails Update(SchedulingSourceDetails updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _ISchedulingSourceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        public SchedulingSourceDetails Delete(SchedulingSourceDetails updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _ISchedulingSourceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        private object SetSaveUpdateParams(SchedulingSourceDetails newEntity, char v)
        {
            object objparams = new
            {
                @Psource_cd = newEntity.SourceCode,
                @Psource_desc = newEntity.SourceDescription,
                @Psource_type = newEntity.SourceTypeCode,
                @Pqty_cd = newEntity.QuantityTypeCode,
                @Pfeed_cd = newEntity.FeederSystemCode,
                @Pfreq_cd = newEntity.FrequencyCode,
                @Peff_dt = newEntity.EffectiveDate,
                @Pexp_dt = newEntity.ExpiryDate,
                @Pfin_ind = newEntity.Financialindicator,
                @Pperiod_close_ind = newEntity.PeriodCloseIndicator,
                @Precon_source_type = newEntity.ReconSourceTypeCode,
                @Pdup_allowed_ind = newEntity.DuplicateAllowedIndicator,
                @Source_File_Name = newEntity.SourceFileName,
                @GL_Source_Code = newEntity.GLSourceCode,
                @calc_source_ind = newEntity.CalculateSourceIndicator,
                @local_currency_ind = newEntity.LocalCurrencyIndicator,
                @Prev_matrix_ind = newEntity.RunRevenueMatrix,
                @PAction = v
            };
            return objparams;
        }
    }
    #endregion

    #region SchedulingSourceLayout
    public class BLSchedulingSourceLayout : IBLSchedulingSourceLayout
    {
        private readonly ISchedulingSourceLayoutRepository _SchedulingSourceLayoutRepository;
        private readonly ISchedulingSourceLayoutDetailRepository _SchedulingSourceLayoutDetailRepository;
        private readonly ISchedulingSourceLayoutAUDRepository _SchedulingSourceLayoutAUDRepository;
        private readonly ISchedulingSourceLayoutSequenceRepository _SchedulingSourceLayoutSequenceRepository;
        private readonly ISchedulingSourceLayoutSequenceAUDRepository _SchedulingSourceLayoutSequenceAUDRepository;


        public BLSchedulingSourceLayout(ISchedulingSourceLayoutRepository SchedulingSourceLayoutRepo, ISchedulingSourceLayoutDetailRepository SchedulingSourceLayoutDetailRepo,
            ISchedulingSourceLayoutAUDRepository SchedulingSourceLayoutAUDRepo, ISchedulingSourceLayoutSequenceRepository SchedulingSourceLayoutSequenceRepo,
           ISchedulingSourceLayoutSequenceAUDRepository SchedulingSourceLayoutSequenceAUDRepo)
        {
            _SchedulingSourceLayoutRepository = SchedulingSourceLayoutRepo;
            _SchedulingSourceLayoutDetailRepository = SchedulingSourceLayoutDetailRepo;
            _SchedulingSourceLayoutAUDRepository = SchedulingSourceLayoutAUDRepo;
            _SchedulingSourceLayoutSequenceRepository = SchedulingSourceLayoutSequenceRepo;
            _SchedulingSourceLayoutSequenceAUDRepository = SchedulingSourceLayoutSequenceAUDRepo;
        }

        public List<SchedulingSourceLayoutEntity> GetRecordList(SchedulingSourceLayoutEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode
            };
            MainViewModel<SchedulingSourceLayoutEntity> ModelData = _SchedulingSourceLayoutRepository.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PEff_dt = searchContext.EffectiveDate,
                @PMode = searchContext.PMode
            };
            MainViewModel<SchedulingSourceLayoutEntity> ModelData = _SchedulingSourceLayoutDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SchedulingSourceLayoutAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingSourceLayoutEntity Update(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceLayoutAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        public SchedulingSourceLayoutEntity Delete(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _SchedulingSourceLayoutAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        public List<SchedulingSourceLayoutEntity> GetSchedulingSourceLayoutSequenceList(SchedulingSourceLayoutEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PEff_dt = searchContext.EffectiveDate
            };
            return _SchedulingSourceLayoutRepository.GetSPData(objparams, message).EntityList;

        }

        public SchedulingSourceLayoutEntity UpdateSchedulingSourceLayoutSequence(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParamsSequence(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceLayoutAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        private object SetSaveUpdateParams(SchedulingSourceLayoutEntity newEntity, char v)
        {
            object objparams = new
            {
                @PSrc_Cd = newEntity.SourceCode,
                @PEff_Dt = string.IsNullOrEmpty(newEntity.EffectiveDate) ? null : newEntity.EffectiveDate,
                @PExp_Dt = string.IsNullOrEmpty(newEntity.ExpiryDate) ? null : newEntity.ExpiryDate,
                @PSrc_Lyt_Desc = newEntity.SourceLayoutDescription,
                @POld_Eff_dt = newEntity.OldEffectiveDate,
                @PAction = newEntity.PMode
            };
            return objparams;
        }

        private object SetSaveUpdateParamsSequence(SchedulingSourceLayoutEntity newEntity, char v)
        {
            object objparams = new
            {
                @PSrc_Cd = newEntity.SourceCode,
                @PEff_Dt = newEntity.EffectiveDate,
                @PStr_Seq = newEntity.StringSequence
            };
            return objparams;
        }
    }
    #endregion

    #region     SchedulingSourceLayout Sequence
    public class BLSchedulingSourceLayoutSequence : IBLSchedulingSourceLayoutSequence
    {
        private readonly ISchedulingSourceLayoutSequenceRepository _SchedulingSourceLayoutSequenceRepository;
        private readonly ISchedulingSourceLayoutSequenceDetailRepository _SchedulingSourceLayoutSequenceDetailRepository;
        private readonly ISchedulingSourceLayoutSequenceAUDRepository _SchedulingSourceLayoutSequenceAUDRepository;
        private readonly ISchedulingSourceLayoutReSequenceRepository _SchedulingSourceLayoutReSequenceRepository;

        public BLSchedulingSourceLayoutSequence(ISchedulingSourceLayoutSequenceRepository SchedulingSourceLayoutSequenceRepo,
          ISchedulingSourceLayoutSequenceAUDRepository SchedulingSourceLayoutSequenceAUDRepo, ISchedulingSourceLayoutReSequenceRepository SchedulingSourceLayoutReSequenceRepository, ISchedulingSourceLayoutSequenceDetailRepository SchedulingSourceLayoutSequenceDetailRepository)
        {
            _SchedulingSourceLayoutSequenceRepository = SchedulingSourceLayoutSequenceRepo;
            _SchedulingSourceLayoutSequenceAUDRepository = SchedulingSourceLayoutSequenceAUDRepo;
            _SchedulingSourceLayoutReSequenceRepository = SchedulingSourceLayoutReSequenceRepository;
            _SchedulingSourceLayoutSequenceDetailRepository = SchedulingSourceLayoutSequenceDetailRepository;
        }
        public List<SchedulingSourceLayoutEntity> GetRecordList(SchedulingSourceLayoutEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PEff_dt = searchContext.EffectiveDate
            };
            MainViewModel<SchedulingSourceLayoutEntity> ModelData = _SchedulingSourceLayoutSequenceRepository.GetSPData(objparams, message);
            return ModelData.EntityList;
        }

        public SchedulingSourceLayoutEntity GetRecordDetail(SchedulingSourceLayoutEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PEff_dt = searchContext.EffectiveDate,
                @PSeq_nbr = searchContext.SequenceNumber
            };
            MainViewModel<SchedulingSourceLayoutEntity> ModelData = _SchedulingSourceLayoutSequenceDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public SchedulingSourceLayoutEntity UpdateSchedulingSourceLayoutReSequence(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetResequenceParams(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceLayoutReSequenceRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        public void Add(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SchedulingSourceLayoutSequenceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingSourceLayoutEntity Update(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceLayoutSequenceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        public SchedulingSourceLayoutEntity Delete(SchedulingSourceLayoutEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _SchedulingSourceLayoutSequenceAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        private object SetResequenceParams(SchedulingSourceLayoutEntity newEntity, char v)
        {
            object objparams = new
            {
                @PSrc_Cd = newEntity.SourceCode,
                @PEff_Dt = newEntity.EffectiveDate,
                @PStr_Seq = newEntity.StringSequence
            };
            return objparams;
        }

        private object SetSaveUpdateParams(SchedulingSourceLayoutEntity newEntity, char v)
        {
            object objparams = new
            {
                @PSrc_Cd = newEntity.SourceCode,
                @PEff_Dt = newEntity.EffectiveDate,
                @PSeq_nbr = newEntity.SequenceNumber,
                @PCol_heading = newEntity.ColumnHeader,
                @PField_Datatype = newEntity.Fielddatatype,
                @PField_Length = newEntity.Fieldlength,
                @PField_Decimals = newEntity.FieldDecimals,
                @PAction = v
            };
            return objparams;
        }
    }
    #endregion

    #region SchedulingSourceSchedule
    public class BLSchedulingSourceSchedule : IBLSchedulingSourceSchedule
    {
        private readonly ISchedulingSourceScheduleRepository _SchedulingSourceScheduleRepository;
        private readonly ISchedulingSourceScheduleDetailRepository _SchedulingSourceScheduleDetailRepository;
        private readonly ISchedulingSourceScheduleAUDRepository _SchedulingSourceScheduleAUDRepository;

        public BLSchedulingSourceSchedule(ISchedulingSourceScheduleRepository SchedulingSourceScheduleRepo, ISchedulingSourceScheduleDetailRepository SchedulingSourceScheduleDetailRepo,
            ISchedulingSourceScheduleAUDRepository SchedulingSourceScheduleAUDRepo)
        {
            _SchedulingSourceScheduleRepository = SchedulingSourceScheduleRepo;
            _SchedulingSourceScheduleDetailRepository = SchedulingSourceScheduleDetailRepo;
            _SchedulingSourceScheduleAUDRepository = SchedulingSourceScheduleAUDRepo;
        }

        public List<SchedulingSourceScheduleEntity> GetRecordList(SchedulingSourceScheduleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PSchdate = searchContext.ScheduleDate == null ? System.DateTime.Now.ToShortDateString() : searchContext.ScheduleDate
            };
            return _SchedulingSourceScheduleRepository.GetSPData(objparams, message).EntityList;

        }

        public SchedulingSourceScheduleEntity GetRecordDetail(SchedulingSourceScheduleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @Pfeedercd = searchContext.FeederCode,
                @PSchdid = searchContext.ScheduleId
            };
            MainViewModel<SchedulingSourceScheduleEntity> ModelData = _SchedulingSourceScheduleDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;

        }

        public void Add(SchedulingSourceScheduleEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SchedulingSourceScheduleAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingSourceScheduleEntity Update(SchedulingSourceScheduleEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceScheduleAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        public SchedulingSourceScheduleEntity Delete(SchedulingSourceScheduleEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _SchedulingSourceScheduleAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;
        }

        private object SetSaveUpdateParams(SchedulingSourceScheduleEntity newEntity, char v)
        {
            object objparams = new
            {
                @Psrccode = newEntity.SourceCode,
                @Pschid = newEntity.ScheduleId,
                @Psch_dt = newEntity.DayId,
                @POSrc_cd = newEntity.SourceTypeCodeOverride,
                @Pcal_src_cd = newEntity.CalculateSourceCode,
                @PNo_src_ind = newEntity.NoSourceIndicator,
                @PSrc_Schedule_id = newEntity.SourceScheduleId,
                @PAction = v
            };
            return objparams;
        }
    }
    #endregion

    #region SchedulingSourceNotify
    public class BLSchedulingSourceNotify : IBLSchedulingSourceNotify
    {
        private readonly ISchedulingSourceNotifyRepository _SchedulingSourceNotifyRepository;
        private readonly ISchedulingSourceNotifyDetailRepository _SchedulingSourceNotifyDetailRepository;
        private readonly ISchedulingSourceNotifyAUDRepository _SchedulingSourceNotifyAUDRepository;

        public BLSchedulingSourceNotify(ISchedulingSourceNotifyRepository SchedulingSourceNotifyRepos, ISchedulingSourceNotifyDetailRepository SchedulingSourceNotifyDetailRepo,
            ISchedulingSourceNotifyAUDRepository SchedulingSourceNotifyAUDRepo)
        {
            _SchedulingSourceNotifyRepository = SchedulingSourceNotifyRepos;
            _SchedulingSourceNotifyDetailRepository = SchedulingSourceNotifyDetailRepo;
            _SchedulingSourceNotifyAUDRepository = SchedulingSourceNotifyAUDRepo;
        }

        public List<SchedulingSourceNotifyEntity> GetRecordList(SchedulingSourceNotifyEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode
            };
            return _SchedulingSourceNotifyRepository.GetSPData(objparams, message).EntityList;
        }

        public SchedulingSourceNotifyEntity GetRecordDetail(SchedulingSourceNotifyEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @PSourceCd = searchContext.SourceCode,
                @PUserid = searchContext.SystemUserID,
                @PNotifyCd = searchContext.NotifyReasonCode
            };
            MainViewModel<SchedulingSourceNotifyEntity> ModelData = _SchedulingSourceNotifyDetailRepository.GetSPData(objparams, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(SchedulingSourceNotifyEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            _SchedulingSourceNotifyAUDRepository.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public SchedulingSourceNotifyEntity Update(SchedulingSourceNotifyEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            return _SchedulingSourceNotifyAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        public SchedulingSourceNotifyEntity Delete(SchedulingSourceNotifyEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete);
            return _SchedulingSourceNotifyAUDRepository.SaveUpdateDeleteSPData(objparams, true, message).Entity;

        }

        private object SetSaveUpdateParams(SchedulingSourceNotifyEntity newEntity, char v)
        {
            object objparams = new
            {
                @PSrc_Cd = newEntity.SourceCode,
                @PNotify_Cd = newEntity.NotifyReasonCode,
                @PUser_id = newEntity.SystemUserID,
                @PAction = v
            };
            return objparams;
        }
    }
    #endregion
}