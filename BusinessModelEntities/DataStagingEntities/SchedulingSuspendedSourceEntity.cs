using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingSuspendedSourceBase : BaseEntity
    {
        public string ErrorCode { get; set; }
        public decimal Amount { get; set; }
        public string ErrorDescription { get; set; }
        public string SourceCode { get; set; }
        public string DeleteIndicator { get; set; }
        public int SuspendId { get; set; }
        public int ScheduleId { get; set; }
    }
    public class SchedulingSuspendedSourceEntity: SchedulingSuspendedSourceBase
    {
        public string AllColumn { get; set; }
        public decimal SourceScheduleId { get; set; }
        public string Direction { get; set; }
        public string SortColumnName { get; set; }
        public string OldSortColumnValue { get; set; }
        public decimal OldErrorId { get; set; }
        public string SourceType { get; set; }
        public string Frequency { get; set; }
        public string SourceScheduleDateTime { get; set; }
        public List<FieldSourceColumnListEntity> FieldSourceColumnListEntity { get; set; }
    }

    public class SchedulingSuspendedSourceGridModel : SchedulingSuspendedSourceBase
    {
        public string ErrorDataColumn1 { get; set; }
        public string ErrorDataColumn2 { get; set; }
        public string ErrorDataColumn3 { get; set; }
        public string ErrorDataColumn4 { get; set; }
        public string ErrorDataColumn5 { get; set; }
    }  

    public class SuspendedStatusEntity : BaseEntity
    {
        public decimal DebitDollar { get; set; }
        public decimal CreditDollar { get; set; }
        public int DebitDollarCount { get; set; }
        public int CreditDollarCount { get; set; }
        public decimal DebitUnit { get; set; }
        public decimal CreditUnit { get; set; }
        public int DebitUnitCount { get; set; }
        public int CreditUnitCount { get; set; }
    }

    public class FieldSourceColumnListEntity : SchedulingSuspendedSourceBase
    {
        public DateTime? EffectiveDate { get; set; }
        public int SequenceNumber { get; set; }
        public string ColumnHeading { get; set; }
        public int Fieldlength { get; set; }
        public string FieldValue { get; set; }
    }
}