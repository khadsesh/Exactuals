using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.DataStaging.DBEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
namespace DataAccessLayer.DataStaging.Repositories
{
    #region Scheduling Source
    public class SchedulingSourceRepository : GenericSPRepository<SchedulingSourceGridModel, npc_sp_stg_getsrc_source_Result>, ISchedulingSourceRepository
    {
        public SchedulingSourceRepository() : base(DataStagingProcNames.SchedulingSourceRepository)
        {
        }

        protected override List<SchedulingSourceGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_source_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceGridModel
                    {
                        SourceCode = a.source_cd,
                        SourceType = a.Source_type,
                        Frequency = a.Frequency,
                        QuantityType = a.quantity_type,
                        EffectiveDate = a.eff_dt,
                        ExpiryDate = a.exp_dt,
                        FrequencyCode = a.frequency_cd,
                        CalculateSourceCode = a.cal_source_cd,
                        FeederSystemCode = a.feeder_system_cd,
                        Financialindicator = a.financial_ind,
                        ReconSourceType = a.Recon_source_type
                    }).ToList();
        }
    }

    public class SchedulingSourceDetailRepository : GenericSPRepository<SchedulingSourceDetails, npc_sp_stg_getsrc_srcdetail_Result>, ISchedulingSourceDetailRepository
    {
        public SchedulingSourceDetailRepository() : base(DataStagingProcNames.SchedulingSourceDetailRepository)
        {
        }

        protected override List<SchedulingSourceDetails> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_srcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceDetails
                    {
                        SourceCode = a.source_cd,
                        SourceDescription = a.source_desc,
                        Financialindicator = a.financial_ind,
                        QuantityTypeCode = a.qty_type_cd,
                        FeederSystemCode = a.feeder_system_cd,
                        SourceTypeCode = a.source_type_cd,
                        FrequencyCode = a.frequency_cd,
                        EffectiveDate = a.eff_dt,
                        ExpiryDate = a.exp_dt,
                        SourceCount = a.srccnt,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        PeriodCloseIndicator = a.period_close_ind,
                        ReconSourceTypeCode = a.recon_source_type_cd,
                        DuplicateAllowedIndicator = a.dup_allowed_ind,
                        SourceFileName = a.source_filename,
                        GLSourceCode = a.gl_source_cd,
                        CalculateSourceIndicator = a.calc_source_ind,
                        LocalCurrencyIndicator = a.local_currency_ind,
                        RunRevenueMatrix = a.rev_matrix_ind
                    }).ToList();
        }
    }

    public class SchedulingSourceAUDlRepository : GenericSPRepository<SchedulingSourceDetails, npc_sp_stg_updsrc_srcdetail_Result>, ISchedulingSourceAUDRepository
    {
        public SchedulingSourceAUDlRepository() : base(DataStagingProcNames.SchedulingSourceAUDRepository)
        {
        }
    }
    #endregion

    #region SchedulingSourceLayout
    public class SchedulingSourceLayoutRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytlst_Result>, ISchedulingSourceLayoutRepository
    {
        public SchedulingSourceLayoutRepository() : base(DataStagingProcNames.SchedulingSourceLayoutRepository)
        {
        }

        protected override List<SchedulingSourceLayoutEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_lytlst_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceLayoutEntity
                    {
                        SourceCode = a.Source_cd,
                        EffectiveDate = a.eff_dt,
                        ExpiryDate = a.exp_dt,
                        SourceLayoutDescription = a.source_layout_Desc
                    }).ToList();
        }
    }

    public class SchedulingSourceLayoutDetailRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytdetail_Result>, ISchedulingSourceLayoutDetailRepository
    {
        public SchedulingSourceLayoutDetailRepository() : base(DataStagingProcNames.SchedulingSourceLayoutDetailRepository)
        {

        }

        protected override List<SchedulingSourceLayoutEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_lytdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceLayoutEntity
                    {
                        SourceCode = a.Source_cd,
                        EffectiveDate = a.eff_dt,
                        ExpiryDate = a.exp_dt,
                        SourceLayoutDescription = a.source_layout_Desc,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();

        }
    }

    public class SchedulingSourceLayoutAUDlRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytdetail_Result>, ISchedulingSourceLayoutAUDRepository
    {
        public SchedulingSourceLayoutAUDlRepository() : base(DataStagingProcNames.SchedulingSourceLayoutAUDRepository)
        {
        }
    }


    #endregion

    #region SchedulingSourceLayout Resequence

    public class SchedulingSourceLayoutSequenceRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytseqlst_Result>, ISchedulingSourceLayoutSequenceRepository
    {
        public SchedulingSourceLayoutSequenceRepository() : base(DataStagingProcNames.SchedulingSourceLayoutSequenceRepository)
        {
        }

        protected override List<SchedulingSourceLayoutEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_lytseqlst_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceLayoutEntity
                    {
                        SourceCode = a.source_cd,
                        SequenceNumber = a.sequence_nbr,
                        ColumnHeader = a.col_heading,
                        EffectiveDate = Convert.ToString(a.eff_Dt)
                    }).ToList();

        }
    }

    public class SchedulingSourceLayoutSequenceDetailRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_getsrc_lytseqdetail_Result>, ISchedulingSourceLayoutSequenceDetailRepository
    {
        public SchedulingSourceLayoutSequenceDetailRepository() : base(DataStagingProcNames.SchedulingSourceLayoutSequenceDetailRepository)
        {

        }

        protected override List<SchedulingSourceLayoutEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_lytseqdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceLayoutEntity
                    {
                        SequenceNumber = a.Sequence_nbr,
                        ColumnHeader = a.col_heading,
                        Fielddatatype = a.field_datatype,
                        Fieldlength = a.field_length,
                        FieldDecimals = a.field_decimals,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SchedulingSourceLayoutSequenceAUDRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytseqdetail_Result>, ISchedulingSourceLayoutSequenceAUDRepository
    {
        public SchedulingSourceLayoutSequenceAUDRepository() : base(DataStagingProcNames.SchedulingSourceLayoutSequenceAUDRepository)
        {
        }
    }

    public class SchedulingSourceLayoutReSequenceRepository : GenericSPRepository<SchedulingSourceLayoutEntity, npc_sp_stg_updsrc_lytreseq_Result>, ISchedulingSourceLayoutReSequenceRepository
    {
        public SchedulingSourceLayoutReSequenceRepository() : base(DataStagingProcNames.SchedulingSourceLayoutReSequenceRepository)
        {
        }
    }
    #endregion 

    #region SchedulingSourceNotify
    public class SchedulingSourceNotifyRepository : GenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_getsrc_notifylist_Result>, ISchedulingSourceNotifyRepository
    {
        public SchedulingSourceNotifyRepository() : base(DataStagingProcNames.SchedulingSourceNotifyRepository)
        {
        }

        protected override List<SchedulingSourceNotifyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_notifylist_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceNotifyEntity
                    {
                        SystemUserID = a.system_userid,
                        LName = a.lname,
                        FName = a.fname,
                        NotifyReason = a.notify_reason,
                        SourceCode = a.source_cd,
                        NotifyReasonCode = a.notify_reason_cd,
                        FullName = a.lname + ", " + a.fname
                    }).ToList();
        }
    }

    public class SchedulingSourceNotifyDetailRepository : GenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_getsrc_notifydetail_Result>, ISchedulingSourceNotifyDetailRepository
    {
        public SchedulingSourceNotifyDetailRepository() : base(DataStagingProcNames.SchedulingSourceNotifyDetailRepository)
        {
        }

        protected override List<SchedulingSourceNotifyEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_notifydetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceNotifyEntity
                    {
                        SystemUserID = a.system_userid,
                        LName = a.lname,
                        FName = a.fname,
                        SourceCode = a.source_cd,
                        NotifyReasonCode = a.notify_reason_cd,
                        Email = a.email,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        CreatedDate = a.created_dt,
                        RevisedDate = a.revised_dt
                    }).ToList();

        }
    }

    public class SchedulingSourceNotifyAUDRepository : GenericSPRepository<SchedulingSourceNotifyEntity, npc_sp_stg_updsrc_notifydetail_Result>, ISchedulingSourceNotifyAUDRepository
    {
        public SchedulingSourceNotifyAUDRepository() : base(DataStagingProcNames.SchedulingSourceNotifyAUDRepository)
        {
        }
    }
    #endregion

    #region SchedulingSourceSchedule
    public class SchedulingSourceScheduleRepository : GenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_getsrc_schedlist_Result>, ISchedulingSourceScheduleRepository
    {
        public SchedulingSourceScheduleRepository() : base(DataStagingProcNames.SchedulingSourceScheduleRepository)
        {
        }

        protected override List<SchedulingSourceScheduleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_schedlist_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceScheduleEntity
                    {
                        ScheduleDate = a.schedule_dt,
                        SourceFrequency = a.source_frequency,
                        SourceType = a.source_type,
                        SourceTypeOverride = a.source_type_override,
                        NoColumnName = a.No_column_name1,
                        ScheduleId = a.schedule_id,
                        Scheduledate = a.schdt
                    }).ToList();

        }
    }

    public class SchedulingSourceScheduleDetailRepository : GenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_getsrc_scheddetail_Result>, ISchedulingSourceScheduleDetailRepository
    {
        public SchedulingSourceScheduleDetailRepository() : base(DataStagingProcNames.SchedulingSourceScheduleDetailRepository)
        {
        }

        protected override List<SchedulingSourceScheduleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_stg_getsrc_scheddetail_Result> spResult)
        {
            return (from a in spResult
                    select new SchedulingSourceScheduleEntity
                    {
                        DayId = a.day_id,
                        SourceTypeCodeOverride = a.source_type_cd_override,
                        CreatedDate = a.created_dt,
                        Createdby = a.created_by,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        SourceCode = a.source_cd,
                        ScheduleId = a.schedule_id,
                        NoSourceIndicator = a.no_source_ind,
                        SourceScheduleId = a.source_Schedule_id,
                        SourceCount = a.srccnt
                    }).ToList();
        }
    }

    public class SchedulingSourceScheduleAUDRepository : GenericSPRepository<SchedulingSourceScheduleEntity, npc_sp_stg_updsrc_scheddetail_Result>, ISchedulingSourceScheduleAUDRepository
    {
        public SchedulingSourceScheduleAUDRepository() : base(DataStagingProcNames.SchedulingSourceScheduleAUDRepository)
        {
        }
    }
    #endregion   
}