using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class ReportsSummaryReconEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string SourceType { get; set; }
        public string SummedDate { get; set; }
        public decimal? PrevPeriodPermDollarAmount { get; set; }
        public decimal? TempDollarAmount { get; set; }
        public decimal? ErrorDollarAmount { get; set; }
        public decimal? PermDollarAmount { get; set; }
        public decimal? MappedDollarAmount { get; set; }
        public decimal? UnmappedUnflaggedDollarAmount { get; set; }
        public decimal? UnmappedFlaggedDollarAmount { get; set; }
        public decimal? PermAdjDollarAmount { get; set; }
        public decimal? PeriodAdjDollarAmount { get; set; }
        public decimal? SumCheckDollarAmount { get; set; }
        public string Sort1 { get; set; }
        public decimal? ParisAdjItdDollarAmount { get; set; }
        public decimal? PopsAdjItdDollarAmount { get; set; }
        public decimal? PopsAdjCurrDollarAmount { get; set; }
        public decimal? PopsAdjPriorPerDollarAmount { get; set; }
        public decimal? ParisAdjCurrDollarAmount { get; set; }
        public decimal? ParisAdjPriorPerDollarAmount { get; set; }
        public string FormatedPeriodEndDate { get; set; }
    }
}