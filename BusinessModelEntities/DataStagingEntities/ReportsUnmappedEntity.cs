using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class ReportsUnmappedEntity : BaseEntity
    {
        public string ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string Sgenno { get; set; }
        public string Sysnumid { get; set; }
        public string SysProd { get; set; }
        public string TerrCode { get; set; }
        public string GlSourceCode { get; set; }
        public string GlCode { get; set; }
        public string GlDescription { get; set; }
        public string DollarAmount { get; set; }
        public string UnitAmount { get; set; }
        public string Exclude { get; set; }
        public string FormattedPeriodEndDate { get; set; }
        public bool ItemMappingIndicator { get; set; }
        public string SourceIndicator { get; set; }
        public string SortType { get; set; }
        public string SourceCode { get; set; }
        public string DatabaseName { get; set; }
        public string UserName { get; set; }
    }
}