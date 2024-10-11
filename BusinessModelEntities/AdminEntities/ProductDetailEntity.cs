using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{
    public class ProductDetailEntity : BaseEntity
    {
        public Nullable<DateTime> PhotoEndDate { get; set; }
        public Nullable<int> ResultViewType { get; set; }
        public string ReportGroupCode { get; set; }
        public int SearchType { get; set; }
        public Nullable<int> MPMNumberType { get; set; }
        public string MPMNumber { get; set; }
        public string SeriesDescription { get; set; }
        public string SeasonDescription { get; set; }
        public string EpisodeTitle { get; set; }
        public string ProductTypeCode { get; set; }
        public Nullable<int> StakeholderId { get; set; }
        public string PPCNumber { get; set; }
        public Nullable<char> ShowIndex { get; set; }
        public int Debug { get; set; }
        public string FormatedEffectiveDate { get; set; }
        public string FormatedExpirationDate { get; set; }
        public string ColorIndex { get; set; }
        public int ProductId { get; set; }
        public string ProductType { get; set; }
        public Nullable<int> SeriesTypeCode { get; set; }
        public string SeriesType { get; set; }
        public bool JointVentureIndex { get; set; }
        public bool CoProductionIndex { get; set; }
        public Nullable<int> GenreCode { get; set; }
        public bool ResidualsForecastIndex { get; set; }
        public string MadeForMarketCode { get; set; }
        public string MadeForDescription { get; set; }

        public string InitialReleaseToMarketCode { get; set; }
        public string InitialReleaseToMarket { get; set; }
        public string InitialReleaseToMarketDate { get; set; }
        public string FormatedPhotoEndDate { get; set; }
        public string FormatedPhotoBeginDate { get; set; }
        public string FormatedAnswerPrintDate { get; set; }
        public string PickUpDate { get; set; }
        public Nullable<int> PerformanceTypeCode { get; set; }
        public string ProductLengthType { get; set; }
        public string PerformanceType { get; set; }
        public string GenreType { get; set; }
        public bool JointDistributionIndex { get; set; }
        public Nullable<int> ResidualPaymentCode { get; set; }
        public string ReportDescription { get; set; }
        public Nullable<int> ParticipationEpisodeCount { get; set; }
        public Nullable<decimal> PackageEpisodeCount { get; set; }
        public string ResidualSignatoryText { get; set; }
        public string ResidualComments { get; set; }
        public string ProductLength { get; set; }
        public string MediaType { get; set; }
        public string SeriesPicNumber { get; set; }
        public string SeasonPicNumber { get; set; }
        public Nullable<int> Dramatic { get; set; }
        public Nullable<int> Active { get; set; }
        public string ShowTypeCd { get; set; }
        public Nullable<decimal> DefaultOverallBudgetAmount { get; set; }
        public Nullable<int> HistoricalNetworkRun { get; set; }
        public Nullable<int> ActiveMiniSeriesIndex { get; set; }
        public string ProductTypeDescription { get; set; }
        public string SetupCompleteIndex { get; set; }
        public string UsageActiveIndex { get; set; }
        public string SeasonYear { get; set; }
        public Nullable<int> RunTimeOverride { get; set; }
        public Nullable<int> ContractEpisodeCount { get; set; }
        public Nullable<decimal> ContractEpisodeHours { get; set; }
        public Nullable<int> ActualEpisodeCount { get; set; }
        public Nullable<decimal> ActualEpisodeHours { get; set; }
        public Nullable<bool> ResidualObligation { get; set; }
        public string SetupStartedIndex { get; set; }
        public string DigitalFlag { get; set; }
        public string ParticipationObligation { get; set; }
        public Nullable<int> FreeWindowOverrideCode { get; set; }
        public string Currency { get; set; }
        public string Talent { get; set; }
        public Nullable<int> FormatedProductTypeCode { get; set; }
        public Nullable<DateTime> DomesticTheatricalReleaseDate { get; set; }
        public Nullable<DateTime> ForeignTheatricalReleaseDate { get; set; }
        public Nullable<DateTime> DomesticHighVideoReleaseDate { get; set; }
        public Nullable<DateTime> ForeignHighVideoReleaseDate { get; set; }
        public string PrincipalPhotography { get; set; }
        public string Type { get; set; }
        public string ProductTitle { get; set; }
        public string EpisodeNumber { get; set; }
        public string GuildStatus { get; set; }
        public string EpisodePicNumber { get; set; }
        public Nullable<DateTime> PhotoBeginDate { get; set; }
        public string EidrNumber { get; set; }
        #region  Series Prop        
        public string SeriesTitle { get; set; }
        public string SeasonTitle { get; set; }
        public string SeasonNumber { get; set; }
        public string Level { get; set; }
        public Nullable<int> EpisodeCount { get; set; }
        public Nullable<int> PartEpisodeCount { get; set; }
        public string Length { get; set; }
        public Nullable<DateTime> TelecastDate { get; set; }
        public string Genre { get; set; }
        public string StartYear { get; set; }
        public string ReportGroup { get; set; }
        public string TVIndicator { get; set; }
        public string FullTitle { get; set; }
        public bool ShowSeriesDetails { get; set; }
        public string CalledFrom { get; set; }
        #endregion

    }

    public class ProductDetail : BaseEntity
    {
        public ProductDetail()
        {
            NodeFullPath = new List<int>();
        }
        public string ProductTitle { get; set; }
        public int ProductId { get; set; }
        public List<int> NodeFullPath { get; set; }
        public char ExpiredIndicator { get; set; }
    }

    public class ProductGuildCompleteStatus : BaseEntity
    {
        public string Status { get; set; }
    }

    public class ProductTreeview : ProductDetail
    {
        public List<ProductDetail> ChildProduct = new List<ProductDetail>();
    }

    public class ProductGridModel : BaseEntity
    {
        public ProductGridModel()
        {
            NodeFullPath = new List<int>();
        }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public Nullable<DateTime> PhotoBeginDate { get; set; }
        public Nullable<DateTime> EffectiveDate { get; set; }
        public Nullable<DateTime> ExpirationDate { get; set; }
        public string FamilyMpmNumber { get; set; }
        public string ProductMpmNumber { get; set; }
        public string IssueMpmNumber { get; set; }
        public string EpisodePicNumber { get; set; }
        public string EpisodeNumber { get; set; }
        public int ParentId { get; set; }
        public int ChildId { get; set; }
        public string TitleDescription { get; set; }
        public int Sort { get; set; }
        public char ExpiredIndex { get; set; }
        public string MPMNumber { get; set; }
        public List<ProductTreeview> TreeViewData { get; set; }
        public List<int> NodeFullPath { get; set; }
    }
}