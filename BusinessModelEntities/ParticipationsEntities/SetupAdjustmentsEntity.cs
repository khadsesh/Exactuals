using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class SetupAdjustmentsEntity : BaseEntity
    {
        public int DayDate { get; set; }
        public string RowLabel { get; set; }
        public int? RowNumber { get; set; }
        public int? ColumnSequenceNumber { get; set; }
        public int? StatementId { get; set; }
        public string ColorIndicator { get; set; }
        public string ColumnLabel { get; set; }
        public string StatementItemCode { get; set; }
        public string Description { get; set; }
        public string PriorITD { get; set; }
        public string Current { get; set; }
        public string Cumulative { get; set; }
        public object FormatDynamicData { get; set; }
    }

    public class SetupAdjustmentItemListEntity : BaseEntity
    {
        public int DayDate { get; set; }
        public int? StmtId { get; set; }
        public string ItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public double? AcceptedAmount { get; set; }
        public double? TotalAmount { get; set; }
        public int? AcceptedUnits { get; set; }
        public int? TotalUnits { get; set; }
        public string AdjustmentItemCode { get; set; }
        public string Indicator { get; set; }
    }
}