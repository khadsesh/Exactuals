using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class SetupFootnotesEntity : BaseEntity
    {
        public int FootnoteId { get; set; }
        public int StatementId { get; set; }
        public int SequenceNumber { get; set; }
        public int CombinedOrder { get; set; }
        public string PeriodFrom { get; set; }
        public string PeriodTo { get; set; }
        public string PlacementType { get; set; }
        public string NotePlacement { get; set; }
        public string FootnoteDesc { get; set; }
        public string FromDayDate { get; set; }
        public string ToDayDate { get; set; }
        public int? ColumnNumber { get; set; }
        public int? RowNumber { get; set; }
        public int? ProductId { get; set; }
        public bool SelectedIndicator { get; set; }
        public string ColumnLabel { get; set; }
        public string RowLabel { get; set; }
        public string ProductTitle { get; set; }
        public string ObligationExists { get; set; }
        public string Indicator { get; set; }
        public int? DayId { get; set; }
        public string StringSeq { get; set; }
    }
}