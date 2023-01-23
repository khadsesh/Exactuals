using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class RulesGuildObligationContractHierTreeModel : TreeNodeEntity
    {
        public RulesGuildObligationContractHierTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int? NodeLevelNumber2 { get; set; }
        public int? NodeLevelNumber3 { get; set; }
        public int? GuildStkRoleId { get; set; }
        public int? VersionNameId { get; set; }
        public int? ContractVersionId { get; set; }
    }

    public class ResidualContractHeaderEntity : BaseEntity
    {
        public int? GuildStkRoleId { get; set; }
        public int? ContractVersionId { get; set; }
        public string Mode { get; set; }
        public string GuildName { get; set; }
        public string VersionName { get; set; }
        public string VersionEffDate { get; set; }
        public string VersionExpDate { get; set; }
        public string AirReleaseEffDate { get; set; }
        public string AllocationType { get; set; }
    }

    public class RulesGuildObligationModelEntity : BaseEntity
    {
        public string Mode { get; set; }
        public string UpdateTableMode { get; set; }
        public string FormulaCode { get; set; }
        public string RowString { get; set; }
        public int? ContractVersionId { get; set; }
        public string MFMCode { get; set; }
        public int? MediaTypeCode { get; set; }
        public int? ShowTypeCode { get; set; }
        public int? ContractMarketId { get; set; }
        public int? MarketMatrixId { get; set; }
        public int? PageNumber { get; set; }
        public int? TerrTemplateId { get; set; }
        public RulesGuildObligationCopyEntity CopyEntity { get; set; }
        public RulesGuildObligationDetailSelEntity DetailSelEntity { get; set; }
        public RulesGuildObligationDependentDetailEntity DependentDetailEntity { get; set; }
        public RulesGuildObligationModelEntity()
        {
            DependentDetailEntity = new RulesGuildObligationDependentDetailEntity();
        }
    }

    public class RulesGuildObligationCopyEntity : BaseEntity
    {
        public string MFMCodeFrom { get; set; }
        public int? MediaTypeCodeFrom { get; set; }
        public string R2MGroupCodeFrom { get; set; }
        public string MFMCodeTo { get; set; }
        public int? MediaTypeCodeTo { get; set; }
        public string R2MGroupCodeTo { get; set; }
    }

    public class RulesGuildObligationCalculationMatrixEntity : BaseEntity
    {
        public int ContractMarketId { get; set; }
        public string R2MGroupDesc { get; set; }
        public string FormulaDesc { get; set; }
        public string DefaultIndicator { get; set; }
        public string DefaultIndicatorFormatted { get; set; }
        public string LengthFormula { get; set; }
        public Boolean? HighBudgetIndicator { get; set; }
        public int? MarketMatrixId { get; set; }
    }

    public class RulesGuildObligationContractHierEntity : BaseEntity
    {
    }

    public class RulesGuildObligationDetailSelEntity : BaseEntity
    {
        public string FormulaDesc { get; set; }
        public string LengthFormula { get; set; }
        public string PensionIndicator { get; set; }
        public string InclusiveIndicator { get; set; }
        public string AggMktIndicator { get; set; }
        public string MarketComment { get; set; }
        public string FormulaCode { get; set; }
        public string HighBudgetCode { get; set; }
        public string ItemCode { get; set; }
        public string DramaticIndicator { get; set; }
        public string DefaultIndicator { get; set; }
        public string ApprovedIndicator { get; set; }
    }

    public class RulesGuildObligationDetailEntity : BaseEntity
    {
        public int? MarketMatrixId { get; set; }
        public string CalcTypeCode { get; set; }
        public string FormulaCode { get; set; }
        public bool? PensionIndicator { get; set; }
        public bool? InclusiveIndicator { get; set; }
        public bool? AggMktIndicator { get; set; }
        public string MarketComment { get; set; }
        public string R2MGroupDesc { get; set; }
        public string R2MGroupCode { get; set; }
        public string MFMCode { get; set; }
        public string LengthFomula { get; set; }
        public string FormulaDesc { get; set; }
        public decimal? PCTApplToOverage { get; set; }
        public decimal? OneHourCeilingPCT { get; set; }
        public decimal? OneHourFloorPCT { get; set; }
        public decimal? OneHourDenominatorAmt { get; set; }
        public decimal? LongformCeilingPCT { get; set; }
        public decimal? LongformFloorPCT { get; set; }
        public decimal? LongformDenominatorAmt { get; set; }
        public decimal? Le30Denominator { get; set; }
        public decimal? Gt30Denominator { get; set; }
        public int? RunPlateau { get; set; }
        public int? YearsAfterAirDate { get; set; }
        public int? DeductibleUnitNumber { get; set; }
        public int? DeductibleRunNumber { get; set; }
        public decimal? OffCameraAnnouncerPCT { get; set; }
        public int? UnitPlateau { get; set; }
        public decimal? ObligationPCT { get; set; }
        public decimal? HitchcockPCTOfApplMin { get; set; }
        public decimal? SubscriberRate1 { get; set; }
        public decimal? SubscriberRate2 { get; set; }
        public decimal? SubscriberRate3 { get; set; }
        public decimal? SubscriberRate4 { get; set; }
        public decimal? PlateauPCThigh { get; set; }
        public decimal? PlateauPCTlow { get; set; }
        public int? TerrTemplateId { get; set; }
        public string HighBudgetCode { get; set; }
        public int? ProductItemId { get; set; }
        public int? RevenueItemId { get; set; }
        public bool? DramaticIndicator { get; set; }
        public bool? DefaultIndicator { get; set; }
        public decimal? DramaticPCT { get; set; }
        public decimal? NondramaticPCT { get; set; }
        public int? ThresholdRunNumber { get; set; }
        public int? ThresholdEpisodeNumber { get; set; }
        public int? OffCameraTalentRoleId { get; set; }
        public int? SubscriberCount { get; set; }
        public decimal? DiscountOverSubcnt { get; set; }
        public decimal? DiscountUnderSubcnt { get; set; }
        public decimal? RevenuePCT { get; set; }
        public decimal? HighBudgetAmt { get; set; }
        public int? ProductLengthThreshold { get; set; }
        public int? DeductiblEBFItemId { get; set; }
        public int? DownloadUnitItemId { get; set; }
        public Boolean? ApprovedIndicator { get; set; }
        public int? ShowTypeCode { get; set; }
        public decimal? GrossReceiptsOutRightPCT { get; set; }
    }

    public class RulesGuildObligationDependentDetailEntity : BaseEntity
    {
        public List<GridModel> GridModel { get; set; }
        public List<GridModel> GridModelSecond { get; set; }
        public List<GridModel> GridModelThird { get; set; }
        public RulesGuildObligationDetailEntity DetailEntity { get; set; }
        public RulesGuildObligationRES02Entity Res02Entity { get; set; }
        public List<RulesGuildObligationRES03Entity> Res03DtlEntity { get; set; }
        public List<RulesGuildObligationRES04Entity> Res04DtlEntity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res05DtlEntity { get; set; }
        public List<RulesGuildObligationRES06Entity> Res06DtlEntity { get; set; }
        public List<RulesGuildObligationRES07Entity> Res07DtlEntity { get; set; }
        public RulesGuildObligationRES08Entity Res08Entity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res10DtlEntity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res11DtlEntity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res12DtlEntity { get; set; }
        public List<RulesGuildObligationRES13Entity> Res13DtlEntity { get; set; }
        public List<RulesGuildObligationRES15Entity> Res15DtlEntity { get; set; }
        public RulesGuildObligationRES16Entity Res16Entity { get; set; }
        public List<RulesGuildObligationRES17Entity> Res17DtlEntity { get; set; }
        public List<RulesGuildObligationRES17PlateauEntity> Res17PlateauDtlEntity { get; set; }
        public List<RulesGuildObligationRES18Entity> Res18DtlEntity { get; set; }
        public List<RulesGuildObligationRES17Entity> Res19DtlEntity { get; set; }
        public List<RulesGuildObligationRES22Entity> Res22DtlEntity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res23DtlEntity { get; set; }
        public List<RulesGuildObligationRES24Entity> Res24DtlEntity { get; set; }
        public List<RulesGuildObligationRES25Entity> Res25DtlEntity { get; set; }
        public List<RulesGuildObligationRES26Entity> Res26DtlEntity { get; set; }
        public List<RulesGuildObligationRES27Entity> Res27DtlEntity { get; set; }
        public RulesGuildObligationRES28Entity Res28Entity { get; set; }
        public RulesGuildObligationRES29Entity Res29Entity { get; set; }
        public List<RulesGuildObligationRES30Entity> Res30DtlEntity { get; set; }
        public RulesGuildObligationRES31Entity Res31Entity { get; set; }

        public RulesGuildObligationDependentDetailEntity()
        {
            DetailEntity = new RulesGuildObligationDetailEntity();
        }
    }

    public class GridModel
    {
        public string field { get; set; }
        public string title { get; set; }
        public int width { get; set; }
        public bool filterable { get; set; }
        public string format { get; set; }
        public string filter { get; set; }
        public string type { get; set; }
        public bool isMandatory { get; set; }
        public decimal? minVal { get; set; }
        public decimal? maxVal { get; set; }
        public string alignment { get; set; }
    }

    public class ResRulesGridColMapping
    {
        public string RuleName { get; set; }
        public List<GridModel> GridModel { get; set; }
        public List<GridModel> GridModelSecond { get; set; }
        public List<GridModel> GridModelThird { get; set; }
    }
    public class RulesGuildObligationJobCategoryEntity : BaseEntity
    {
    }

    public class RulesGuildObligationRES02Entity : BaseEntity
    {
        public List<RulesGuildObligationRES02DtlEntity> Res02DtlEntity { get; set; }
        public List<RulesGuildObligationRES02BaseDetailEntity> Res02CalculationBaseEntity { get; set; }
    }

    public class RulesGuildObligationRES02DtlEntity : RulesBaseEntity
    {
        public decimal? BeginAmount { get; set; }
        public decimal? EndAmount { get; set; }
        public decimal? ApplMinPCT { get; set; }
        public decimal? IncrementalAmount { get; set; }
        public string ProductLength { get; set; }
    }

    public class RulesGuildObligationRES02BaseDetailEntity : RulesBaseEntity
    {
        public string ProductLengthCode { get; set; }
        public int? BeginDay { get; set; }
        public int? EndDay { get; set; }
        public decimal? BaseAmount { get; set; }
    }

    public class RulesGuildObligationRES03Entity : RulesBaseEntity
    {
        public string FromReleaseDate { get; set; }
        public string ToReleaseDate { get; set; }
        public decimal? GrossReceiptsOutrightPCT { get; set; }
        public int InclusiveIndicator { get; set; }
        public string InclusiveIndicatorFormatted { get; set; }
    }

    public class RulesGuildObligationRES04Entity : RulesBaseEntity
    {
        public string BeginReleaseDate { get; set; }
        public string EndReleaseDate { get; set; }
        public decimal? BeginAmount { get; set; }
        public decimal? EndAmount { get; set; }
        public decimal? ApplMinPCT { get; set; }
        public int InclusiveIndicator { get; set; }
        public string InclusiveIndicatorFormatted { get; set; }

    }

    public class RulesGuildObligationRES05Entity : RulesBaseEntity
    {
        public string StarIndicator { get; set; }
        public string ShowTypeCode { get; set; }
        public int? FromRunNumber { get; set; }
        public int? ToRunNumber { get; set; }
        public decimal? ApplMinPCT { get; set; }
        public decimal? AdditionalFeesPCT { get; set; }
    }

    public class RulesGuildObligationRES06Entity : RulesBaseEntity
    {
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public int? LevelNbr { get; set; }
        public decimal? BeginAmount { get; set; }
        public decimal? ApplMinPCT { get; set; }
    }

    public class RulesGuildObligationRES07Entity : RulesBaseEntity
    {
        public string DramaIndicator { get; set; }
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public decimal? BeginAmount { get; set; }
    }

    public class RulesGuildObligationRES08Entity : BaseEntity
    {
        public List<RulesGuildObligationRES08DetailEntity> Res08DtlEntity { get; set; }
        public List<RulesGuildObligationRES08DetailEntity> Res17DtlEntity { get; set; }
        public List<RulesGuildObligationRES08DetailTalentCellingEntity> Res08TalentCellingEntity { get; set; }
    }

    public class RulesGuildObligationRES08DetailEntity : RulesBaseEntity
    {
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public int? FromRunNumber { get; set; }
        public int? ToRunNumber { get; set; }
        public decimal? ApplMinPCT { get; set; }
    }

    public class RulesGuildObligationRES08DetailTalentCellingEntity : RulesBaseEntity
    {
        public string Work3Weeks { get; set; }
        public string ProductLength { get; set; }
        public decimal? CeilingAmount { get; set; }
        public string ProductLengthCode { get; set; }
    }

    public class RulesGuildObligationRES08R2MDetailEntity : RulesBaseEntity
    {
        public string MFMCode { get; set; }
        public string MFMDesc { get; set; }
        public string R2MGroupCode { get; set; }
        public string R2MGroupDesc { get; set; }
    }

    public class RulesGuildObligationRES13Entity : RulesBaseEntity
    {
        public int? TalentCount { get; set; }
        public decimal? DistGrossPCT { get; set; }
    }

    public class RulesGuildObligationRES15Entity : RulesBaseEntity
    {
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public string DramaIndicator { get; set; }
        public decimal? BaseAmount { get; set; }
    }

    public class RulesGuildObligationRES16Entity : BaseEntity
    {
        public List<RulesGuildObligationRES04Entity> Res16DtlEntity { get; set; }
        public List<RulesGuildObligationRES05Entity> Res16CalculationBaseEntity { get; set; }
    }

    public class RulesGuildObligationRES17Entity : RulesBaseEntity
    {
        public string HighBudgetInd { get; set; }
        public string ProductLength { get; set; }
        public decimal? PlateauAmount { get; set; }
        public decimal? AdditionalFeesAmount { get; set; }
    }

    public class RulesGuildObligationRES17PlateauEntity : RulesBaseEntity
    {
        public string HighBudgetInd { get; set; }
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public decimal? PlateauAmount { get; set; }
        public decimal? AdditionalFeesAmount { get; set; }
    }

    public class RulesGuildObligationRES18Entity : RulesBaseEntity
    {
        public string Year { get; set; }
        public string GSubscriber { get; set; }
        public decimal? GRatePCT { get; set; }
        public string LSubscriber { get; set; }
        public decimal? LRatePCT { get; set; }
    }

    public class RulesGuildObligationRES22Entity : RulesBaseEntity
    {
        public string JobCategoryDesc { get; set; }
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public int? TalentRoleId { get; set; }
        public decimal? BaseAmount { get; set; }
    }

    public class RulesGuildObligationRES24Entity : RulesBaseEntity
    {
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public decimal? BaseAmount { get; set; }
    }

    public class RulesGuildObligationRES25Entity : RulesBaseEntity
    {
        public string ProductLength { get; set; }
        public string ProductLengthCode { get; set; }
        public int? FromRunNumber { get; set; }
        public int? ToRunNumber { get; set; }
        public decimal? BaseAmount { get; set; }
    }

    public class RulesGuildObligationRES26Entity : RulesBaseEntity
    {
        public string ShowTypeCode { get; set; }
        public string ZoneTerrCode { get; set; }
        public decimal? ZonePCT { get; set; }

    }

    public class RulesGuildObligationRES27Entity : RulesBaseEntity
    {
        public decimal? BeginAmount { get; set; }
        public decimal? EndAmount { get; set; }
        public decimal? IncrementalAmount { get; set; }
        public decimal? ApplMinPCT { get; set; }

    }

    public class RulesGuildObligationRES28Entity : BaseEntity
    {
        public List<RulesGuildObligationRES28DetailEntity> Res28DtlEntity { get; set; }
        public List<RulesGuildObligationRES28ContractTypeEntity> Res28ContractTypeEntity { get; set; }
    }

    public class RulesGuildObligationRES28DetailEntity : RulesBaseEntity
    {
        public int? ContractRevMinId { get; set; }
        public string BeginUnit { get; set; }
        public string EndUnit { get; set; }
        public decimal? ApplMinPCT { get; set; }
        public int? InclusiveIndicator { get; set; }
        public string InclusiveIndicatorFormatted { get; set; }
    }

    public class RulesGuildObligationRES28ContractTypeEntity : RulesBaseEntity
    {
        public int? ContractCapPCTId { get; set; }
        public int? ContractMarketId { get; set; }
        public int? TalentRoleId { get; set; }
        public string ContractType { get; set; }
        public decimal? CapPCT { get; set; }
    }

    public class RulesGuildObligationRES29Entity : BaseEntity
    {
        public List<RulesGuildObligationRES29DetailEntity> Res29DtlEntity { get; set; }
        public List<RulesGuildObligationRES29DetailFreeWinEntity> Res29DetailFreeWinEntity { get; set; }
    }
    public class RulesGuildObligationRES29DetailEntity : RulesBaseEntity
    {
        public int? StreamMinPCTId { get; set; }
        public int? WindowNo { get; set; }
        public int? NumberOfMonths { get; set; }
        public int? NumberOfWeeks { get; set; }
        public string SystemCodeDesc { get; set; }
        public decimal? WindowPCT { get; set; }
        public int? ApplyPctTo { get; set; }
    }

    public class RulesGuildObligationRES29DetailFreeWinEntity : RulesBaseEntity
    {
        public int? FreeWindayId { get; set; }
        public string SystemCodeDesc { get; set; }
        public int? Days { get; set; }

    }

    public class RulesGuildObligationRES30Entity : RulesBaseEntity
    {
        public int? ContractStreamRevPCTId { get; set; }
        public int? ContractMarketId { get; set; }
        public decimal? PlaceHolderVal { get; set; }
        public decimal? ExhibitionMinPCT { get; set; }
        public int? Graceperiod { get; set; }
        public bool DeleteInd { get; set; }
    }

    public class RulesGuildObligationRES31Entity : BaseEntity
    {
        public List<RulesGuildObligationRES31DetailEntity> Res31DtlEntity { get; set; }
        public List<RulesGuildObligationRES31SubscriberFactorEntity> Res31SubscriberFactorEntity { get; set; }
        public List<RulesGuildObligationRES31TalentCeilingEntity> Res31TalentCeilingEntity { get; set; }
    }

    public class RulesGuildObligationRES31DetailEntity : RulesBaseEntity
    {
        public int? ExhibitiOnYearId { get; set; }
        public int? ContractMarketId { get; set; }
        public int? ExhibitionYearFrom { get; set; }
        public int? ExhibitionYearTo { get; set; }
        public decimal? ExhibitionMinPCT { get; set; }
        public int? AddlDaysDue { get; set; }
        public bool DeleteInd { get; set; }
        public string Message { get; set; }
    }
    public class RulesGuildObligationRES31SubscriberFactorEntity : RulesBaseEntity
    {
        public int? SubscriberFactorId { get; set; }
        public int? ContractMarketId { get; set; }
        public int? DomSubscribersFrom { get; set; }
        public int? DomSubscribersTo { get; set; }
        public decimal? Factor { get; set; }
        public bool DeleteInd { get; set; }
        public string Message { get; set; }
    }

    public class RulesGuildObligationRES31TalentCeilingEntity : RulesBaseEntity
    {
        public int? ContractTalentCeilingId { get; set; }
        public string Work3Weeks { get; set; }
        public int? ProductLengthCode { get; set; }
        public string ProductLength { get; set; }
        public decimal? CeilingAmount { get; set; }
        public bool DeleteInd { get; set; }
        public string Message { get; set; }
    }

    public class RulesBaseEntity : BaseEntity
    {
        public int? TotalPages { get; set; }
        public int? PrimarykeyId { get; set; }
    }
}
