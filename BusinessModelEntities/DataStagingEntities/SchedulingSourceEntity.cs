using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    #region SchedulingSource
    public class SchedulingSourceBase : BaseEntity
    {
        public string SourceCode { get; set; }
        public bool Financialindicator { get; set; }
        public string FeederSystemCode { get; set; }
        public Nullable<int> FrequencyCode { get; set; }
        public Nullable<DateTime> EffectiveDate { get; set; }
        public Nullable<DateTime> ExpiryDate { get; set; }
        public string SourceType { get; set; }
    }

    public class SchedulingSourceGridModel : SchedulingSourceBase
    {
        public string Frequency { get; set; }
        public string QuantityType { get; set; }
        public string CalculateSourceCode { get; set; }
        public string ReconSourceType { get; set; }
    }

    public class SchedulingSourceDetails : SchedulingSourceBase
    {
        public string SourceDescription { get; set; }
        public Nullable<int> QuantityTypeCode { get; set; }
        public Nullable<int> SourceTypeCode { get; set; }
        public Nullable<int> SourceCount { get; set; }
        public bool PeriodCloseIndicator { get; set; }
        public Nullable<int> ReconSourceTypeCode { get; set; }
        public Nullable<bool> DuplicateAllowedIndicator { get; set; }
        public string SourceFileName { get; set; }
        public string GLSourceCode { get; set; }
        public Nullable<bool> CalculateSourceIndicator { get; set; }
        public Nullable<bool> LocalCurrencyIndicator { get; set; }
        public bool RunRevenueMatrix { get; set; }
    }
    #endregion

    #region SchedulingSourceLayout
    public class SchedulingSourceLayoutEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpiryDate { get; set; }
        public string SourceLayoutDescription { get; set; }

        public string PMode { get; set; }
        public string OldEffectiveDate { get; set; }

        public int SequenceNumber { get; set; }
        public string ColumnHeader { get; set; }
        public string StringSequence { get; set; }

        public string Fielddatatype { get; set; }
        public int Fieldlength { get; set; }
        public int? FieldDecimals { get; set; }
    }
    #endregion

    #region SchedulingSourceNotify
    public class SchedulingSourceNotifyEntity : BaseEntity
    {
        public string SystemUserID { get; set; }
        public string LName { get; set; }
        public string FName { get; set; }
        public string NotifyReason { get; set; }
        public string SourceCode { get; set; }
        public int NotifyReasonCode { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
    }
    #endregion

    #region SchedulingSourceSchedule
    public class SchedulingSourceScheduleEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string ScheduleDate { get; set; }
        public string SourceFrequency { get; set; }
        public string SourceType { get; set; }
        public string SourceTypeOverride { get; set; }
        public string NoColumnName { get; set; }
        public int ScheduleId { get; set; }
        public Nullable<DateTime> Scheduledate { get; set; }

        public string FeederCode { get; set; }
        public string CalculateSourceCode { get; set; }

        public string DayId { get; set; }
        public int? SourceTypeCodeOverride { get; set; }
        public Boolean NoSourceIndicator { get; set; }
        public Nullable<int> SourceScheduleId { get; set; }
        public int SourceCount { get; set; }
    }
    #endregion
}
