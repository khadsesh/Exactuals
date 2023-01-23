using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class StmtConversionEntity : BaseEntity
    {
        public int? StmtId { get; set; }
        public string StmtItemCode { get; set; }
        public int? RowNumber { get; set; }
        public string Label { get; set; }
        public string RowLabel { get; set; }
        public string SourceCode { get; set; }
        public string CalSourceCode { get; set; }
        public decimal? SourceAmount { get; set; }
        public decimal? ItdAmount { get; set; }
        public decimal? ControlAmount { get; set; }
        public decimal? Difference { get; set; }
        public int? RowSequenceNumber { get; set; }
        public int? ColumnNumber { get; set; }
        public string ConversionPeriodEnding { get; set; }
        public int? ProductId { get; set; }
        public string ActionType { get; set; }

        public string CallInd { get; set; }
        public StmtConversionDateEntity StmtConversionDateEntity { get; set; }
        public StmtConversionNPBEEntity StmtConversionNPBEEntity { get; set; }
        public StmtConversionInterestEntity StmtConversionInterestEntity { get; set; }
    }

    public class StmtConversionDateEntity : BaseEntity
    {
        public string ProcessInd { get; set; }
        public string PeriodEndDate { get; set; }
        public string ConversionDate { get; set; }
        public string BreakevenDate { get; set; }
        public int? ConvStmtNbr { get; set; }
    }

    public class StmtConversionNPBEEntity : BaseEntity
    {
        public string StmtId { get; set; }
        public double? BreakevenGrspartAmt { get; set; }
        public double? BrkAcctGrossAmt { get; set; }
        public string BreakevenDate { get; set; }
    }

    public class StmtConversionInterestEntity : BaseEntity
    {
        public int VersionId { get; set; }
        public decimal? ParticipationsAmount { get; set; }
        public bool IncludeGrossPartIndicator { get; set; }
        public decimal? InterestbfPartAdmFee { get; set; }
        public bool IncludeGrossPartFeeIndicator { get; set; }
        public decimal? DirectCostAmount { get; set; }
        public bool IncludeDircostIndicator { get; set; }
        public decimal? InterestBfDirectCostFeeAmount { get; set; }
        public bool IncludeDirectCostFeeIndicator { get; set; }
        public decimal? IntrestBfTermDealAmount { get; set; }
        public bool IncludeTermDealIndicator { get; set; }
        public decimal? InterestBfTermDealFeeAmount { get; set; }
        public bool IncludeTermDealFeeIndicator { get; set; }
        public decimal? InterestBfRecoupedPrincipal { get; set; }
        public decimal? InterestBfUnrecoupedPrincipal { get; set; }
        public decimal? InterestBfRecoupedInterest { get; set; }
        public decimal? InterestBfUnrecoupedInterest { get; set; }
        public decimal? ProducerShareAmount { get; set; }
        public string InterestAsOfDateFormatted { get; set; }
    }

    public class SetupStmtConversionSourceUpdateEntity : BaseEntity
    {
        public string ConversionSourceCodeOld { get; set; }
        public string ConversionSourceCodeNew { get; set; }
        public int StatementId { get; set; }
        public string ItemCode { get; set; }
        public int RowNumber { get; set; }
    }
}