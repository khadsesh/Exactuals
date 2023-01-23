using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesHVMarketEntity : BaseEntity
    {
        public string SapMarketCode { get; set; }
        public string SapMarketDescription { get; set; }
        public string CollectionType { get; set; }
        public string RevenueType { get; set; }
        public string DistributionChannelType { get; set; }
        public int? DistributionChannelId { get; set; }
        public int? OldDistributionChannelId { get; set; }
        public string OldCollectionType { get; set; }
        public string OldRevenueType { get; set; }
    }
}