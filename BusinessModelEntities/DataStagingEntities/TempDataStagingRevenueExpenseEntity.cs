using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{    
    public class LicenseSearchEntity : BaseEntity
    {
        public string LicenseSourceCode { get; set; }
        public string StartLicenseCode { get; set; }
        public string SortType { get; set; }
    }
    public class DataSourceSearchEntity : BaseEntity
    {
        public string DataOriginSourceCode { get; set; }
        public string DataOriginCode { get; set; }
        public string CommonCode { get; set; }
        public string DataOriginDesc { get; set; }
    }
    public class RevenueExpenseProductSearchEntity : BaseEntity
    {
        public string ShowIndicator { get; set; }
        public string SearchType { get; set; }
        public string Arg1Category { get; set; }
        public string Arg1Criteria { get; set; }
        public string Arg1Value { get; set; }
        public string Arg2Category { get; set; }
        public string Arg2Criteria { get; set; }
        public string Arg2Value { get; set; }
        public int PIT1800Id { get; set; }
        public string SystemTitle { get; set; }
        public string EffectiveDate1 { get; set; }
        public string ExpireDate1 { get; set; }
        public string EffectiveDate2 { get; set; }
        public string ExpireDate2 { get; set; }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string EraProductTypeDesc { get; set; }
        public string PDLevel { get; set; }
        public DateTime StartYear { get; set; }
        public DateTime SeasonYear { get; set; }
        public string Label { get; set; }
        public string LabelDescription { get; set; }
        public string SelectionId { get; set; }
        public int MFMCode { get; set; }
        public int ColorIndicator { get; set; }
        public int GenNumber { get; set; }
        public string SystemNumberId { get; set; }
        public string SystemProduct { get; set; }
        public string UPDNumber { get; set; }
        public string PictureNumber { get; set; }
        public int EpisodeProductId { get; set; }
        public string EpisodeTitle { get; set; }
        public int SeasonProductId { get; set; }
        public string SeasonTitle { get; set; }
        public int SeriesProductId { get; set; }
        public string SeriesTitle { get; set; }
        public string Direction { get; set; }
        public int OldPitId { get; set; }
        public int OldProductId { get; set; }
        public string OldProductTitle { get; set; }
        public string OldSysTitle { get; set; }
    }

    #region Reve Exp Detail
    public class RevenueExpenseHeadingDetailEntity : BaseEntity
    {
        public string SourceCode { get; set; }
        public string FrequencyDesc { get; set; }
        public string SourceTypeDescription { get; set; }
        public System.DateTime SourceScheduleDateTime { get; set; }
        public string SourceTypeCodeOverrideDesc { get; set; }
        public bool NoSourceIndicator { get; set; }
        public string Status { get; set; }
        public string AddEdit { get; set; }
        public Nullable<int> QuantityTypeCode { get; set; }
        public string QuantityTypeDescription { get; set; }
        public Nullable<int> FrequencyCode { get; set; }
        public string CalenderSourceCode { get; set; }
    }
    public class RevenueExpenseDetailEntity : BaseEntity
    {
        public decimal? ActualDebitDollar { get; set; }
        public decimal? ActualCreditDollar { get; set; }
        public int? ActualDebitDollarCount { get; set; }
        public int? ActualCreditDollarCount { get; set; }
        public decimal? ErrorDebitDollar { get; set; }
        public decimal? ErrorCreditDollar { get; set; }
        public int? ErrorDebitDollarCount { get; set; }
        public int? ErrorCreditDollarCount { get; set; }
        public decimal? ActualDebitUnit { get; set; }
        public decimal? ActualCreditUnit { get; set; }
        public int? ActualDebitUnitCount { get; set; }
        public decimal? ErrorDebitUnit { get; set; }
        public decimal? ErrorCreditUnit { get; set; }
        public int? ErrorDebitUnitCount { get; set; }
        public int? ErrorCreditUnitCount { get; set; }
        public int? SourceScheduleId { get; set; }
        public Nullable<System.DateTime> SourceScheduleSateTime { get; set; }
        public int? ScheduleId { get; set; }
        public string TableIndicator { get; set; }
        public string SourceScheduleList { get; set; }
        public RevenueExpenseHeadingDetailEntity RevenueExpenseHeadingDetailEntity { get; set; }
    }    
    public class DataStagingRevenuseExpenseDetailEntity : RevenueExpenseProductDetailSearchContext
    {
        public string Alloc { get; set; }
        public int Adjustment { get; set; }
        public decimal DollarAmt { get; set; }
        public int UnitNet { get; set; }        
        public int RevenueId { get; set; }        
        public string LabelDescription { get; set; }
        public Nullable<int> sGenNumber { get; set; }
        public string SystemNumberId { get; set; }
        public string SystemProduct { get; set; }
        public string updNumber { get; set; }
        public string TerritotyTypeCode { get; set; }
        public string ContractDescription { get; set; }
        public string licenseName { get; set; }
        public string DataOriginSourceCode { get; set; }
        public string DataOriginDescriptione { get; set; }
        public string DistributionChannel { get; set; }
        public string CalSourceCode { get; set; }
        public string FrequencyCode { get; set; }
        public string OriginalCalSourceCode { get; set; }
        public Nullable<int> OriginalDayId { get; set; }
        public string CommonCode1 { get; set; }
        public string CommonCode2 { get; set; }
        public decimal AdjDollarAmount { get; set; }
        public decimal UnitDollarAmount { get; set; }
        public decimal UnitAdjDollarAmount { get; set; }
        public int TempRevenueId { get; set; }
        public string ProductTitle { get; set; }
        public string SelectionId { get; set; }
        public string SelectionTitle { get; set; }
        public string GLDescription { get; set; }
        public string TerritoryName { get; set; }
        public string QTYTypeCode { get; set; }
        public decimal DollarAmount { get; set; }
        public string LicenseSourceCode { get; set; }
        public string LicenseCode { get; set; }
        public string ContractSourceCode { get; set; }
        public string ContractCode { get; set; }
        public int PIT1800Id { get; set; }
    }

    public class DataStagingRevenueExpenseTotalDetailsEntity : BaseEntity
    {
        public decimal DollarCr { get; set; }
        public decimal DollarDr { get; set; }
        public decimal UnitDr { get; set; }
        public decimal UnitCr { get; set; }
        public decimal DollarCntCr { get; set; }
        public decimal DollarCntDr { get; set; }
        public decimal AdjCr { get; set; }
        public decimal AdjDr { get; set; }
        public decimal AdjUnitDr { get; set; }
        public decimal AdjUnitCr { get; set; }
        public decimal AdjCntCr { get; set; }
        public decimal AdjCntDr { get; set; }

    }
    #endregion

    #region Rev Exp Product Deatils
    public class RevenueExpenseProductDetailEntity : RevenueExpenseProductDetailBase
    {
        public RevenueExpenseProductDetailSearchContext SearchParameter { get; set; }
        public int TempRevenueId { get; set; }
        public string ProductTitle { get; set; }
        public string SelectionId { get; set; }
        public string SelectionTitle { get; set; }
        public string GLDescription { get; set; }
        public string GLTolIndicator { get; set; }
        public string TerritoryName { get; set; }
        public string ProductAllocationIndicator { get; set; }
        public string TerritoryAllococationIndicator { get; set; }
        public string SelectionAllocationIndicator { get; set; }
        public string PropertyAllocationIndicator { get; set; }
        public string QTYTypeCode { get; set; }
        public string QuantityTypeDescription { get; set; }
        public decimal DollarAmount { get; set; }
        public decimal UnitAmount { get; set; }
        public string LicenseSourceCode { get; set; }
        public string LicenseCode { get; set; }
        public string ContractSourceCode { get; set; }
        public string ContractCode { get; set; }
        public string CategoryAllocIndicator { get; set; }
        public int PIT1800Id { get; set; }        
        public string Direction { get; set; }
        public int OldTempId { get; set; }        
    }
    public class RevenueExpenseProductDetailSearchContext : RevenueExpenseProductDetailBase
    {
        public string TypeIndicator { get; set; }
        public int ScheduleId { get; set; }
        public string SourceScheduleList { get; set; }
        public int PIT1800IdChild { get; set; }
        public int ContractId { get; set; }
        public int LicenseId { get; set; }
        public string DataOriginSourceCd { get; set; }
        public string DataOriginCode { get; set; }
        public int DistributorChannelId { get; set; }
        public int MeasureTypeCode { get; set; }
        public string SortType { get; set; }
        public string OldSortValue { get; set; }
        public string LabelCode { get; set; }
        public string CalaculateSourceCode { get; set; }
        public string DayId { get; set; }
        public string Direction { get; set; }
        public int Debug { get; set; }
        public decimal OldRevenueId { get; set; }
        public decimal OldHomeVideoId { get; set; }
        public decimal OldProdcutionCostId { get; set; }

    }
    public class RevenueExpenseProductDetailBase : BaseEntity
    {
        public int ProductId { get; set; }
        public int SourceScheduleId { get; set; }
        public string MFMCode { get; set; }
        public string R2MCode { get; set; }
        public string GLSourceCode { get; set; }
        public string GLCode { get; set; }
        public string TerritoryCode { get; set; }
    }
    #endregion    
}