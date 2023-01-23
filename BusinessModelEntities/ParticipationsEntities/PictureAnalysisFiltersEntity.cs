using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class PictureAnalysisFiltersEntity : BaseEntity
    {
        public int FilterId { get; set; }
        public string FilterDescription { get; set; }
    }

    public class PictureAnalysisFiltersIncludeExcludeEntity : BaseEntity
    {
        public int FilterId { get; set; }
        public int? FilterExcludeId { get; set; }
        public int? IncludeIndicator { get; set; }
        public string IncludeType { get; set; }
        public string ExcludeDescription { get; set; }
        public string Detail { get; set; }
        public string R2mGroupCode { get; set; }
        public string TerritoryCode { get; set; }
        public string ShortName { get; set; }
        public string SourceCode { get; set; }
        public int? VideoIndicator { get; set; }
        public string LabelCode { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string DataOriginDescription { get; set; }
        public string DataOriginCode { get; set; }
        public int? CollectionTypeCode { get; set; }
        public int? RevenueTypeCode { get; set; }
        public int? DistChannelId { get; set; }
        public int? SalesCategoryCode { get; set; }
    }
}
