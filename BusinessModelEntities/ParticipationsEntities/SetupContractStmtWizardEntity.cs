using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class StmtWizardCommonEntity : BaseEntity
    {
        public string WizardType { get; set; }
        public int? WizardId { get; set; }
        public int? WizardTVTermsId { get; set; }
        public int? WizardTVStmtId { get; set; }
    }

    public class StmtWizardAssignTemplatesEntity : StmtWizardCommonEntity
    {
        public int? FeeTemplateId { get; set; }
        public Nullable<int> GrossTemplateId { get; set; }
        public Nullable<int> NetTemplateId { get; set; }
        public string StatementDesc { get; set; }
        public Nullable<int> BreakEvenGrossTemplateId { get; set; }
        public Nullable<int> BreakEvenNetFixedTemplateId { get; set; }
        public Nullable<int> BreakEvenNetRollingTemplateId { get; set; }
        public int? ContractId { get; set; }
        public int DeleteAllIndicator { get; set; }
        public int? NumberOfBreak { get; set; }
        public string ContractType { get; set; }
        public StmtWizardTVAssignTemplatesEntity StmtWizardTVAssignTemplatesEntity { get; set; }
        public StmtWizardAssignTemplatesEntity()
        {
            StmtWizardTVAssignTemplatesEntity = new StmtWizardTVAssignTemplatesEntity();
        }
    }

    public class StmtWizardGrossStmtTermsEntity : StmtWizardCommonEntity
    {
        public int StatementId { get; set; }
        public string StatementItemDesc { get; set; }
        public Nullable<decimal> MinmaxFlatAmmount { get; set; }
        public decimal? MinmaxPct { get; set; }
        public string MinmaxItemCode { get; set; }
        public Nullable<decimal> MinmaxRate { get; set; }
        public int GrossNetId { get; set; }
        public bool ItemExcludeIndicator { get; set; }
        public int VersionId { get; set; }
        public string BrakeFixedIndicator { get; set; }
        public decimal? No_Column_Name1 { get; set; }
        public string StmtDescription { get; set; }
    }

    public class StmtWizardNetStmtTermsEntity : StmtWizardGrossStmtTermsEntity
    {
        public int? BreakNetFixedTemplateId { get; set; }
        public int? BreakNetRollingTemplateId { get; set; }
        public string NetFixed { get; set; }
        public string NetRolling { get; set; }
    }

    #region Royalty Rate Overrides
    public class StmtWizardRoyaltyRateOverrideGridModel : StmtWizardCommonEntity
    {
        public bool? DefaultIndicatior { get; set; }
        public string StatementItemDesc { get; set; }
        public string HomeVideoCategory { get; set; }
        public string ItemCategory { get; set; }
        public Nullable<int> HomeVideoCategoryCode { get; set; }
        public string ItemCode { get; set; }
    }

    public class StmtWizardRoyaltyRateOverrideEntity : StmtWizardCommonEntity
    {
        public Nullable<int> HomeVideoCategoryCode { get; set; }
        public string ItemCode { get; set; }
        public string ContractItemCode { get; set; }
        public string GlItemCode { get; set; }
        public RoyaltyRateWizardEntity RoyaltyRateWizardEntity { get; set; }
        public StmtWizardRoyaltyRateOverrideEntity()
        {
            RoyaltyRateWizardEntity = new RoyaltyRateWizardEntity();
        }
        public int TemplateStmtId { get; set; }
    }

    public class RoyaltyRateWizardEntity : StmtWizardCommonEntity
    {
        public Nullable<int> HomeVideoFormatCode { get; set; }
        public bool DeductReservesInd { get; set; }
        public Nullable<decimal> SellThru { get; set; }
        public Nullable<decimal> Rental { get; set; }
        public string FirstTimeLoad { get; set; }
        public string ItemStr { get; set; }
        public string HomeVideoCategoryStr { get; set; }
        public string SellPercentChanged { get; set; }
        public string RentPercentChanged { get; set; }
    }
    #endregion

    public class StmtWizardContractStmtEntity : StmtWizardCommonEntity
    {
        public int GroupBreakevenId { get; set; }
        public string StmtNumber { get; set; }
        public Nullable<int> SequenceNumber { get; set; }
        public string Action { get; set; }
        public decimal? DistfeePct { get; set; }
        public decimal? HVRoyaltyRentalPct { get; set; }
        public decimal? HVRoyaltySellthruPct { get; set; }
        public Nullable<bool> Prorate { get; set; }
        public string FixedRollingInd { get; set; }
        public string StmtDescription { get; set; }
        public string TriggerEvent { get; set; }
        public string GrossNetInd { get; set; }
        public string BreakTypeCode { get; set; }
        public string DisableFixed { get; set; }
        public string NextDescription { get; set; }
        public int ContractId { get; set; }
    }

    public class StmtWizardBonusEntity : StmtWizardCommonEntity
    {
        public int BonusId { get; set; }
        public Nullable<decimal> BonusAmount { get; set; }
        public string PaymentType { get; set; }
        public string CommonCode { get; set; }
        public string PreviouslyPaid { get; set; }
        public string CheckDate { get; set; }
        public string CommonCode1 { get; set; }
        public Nullable<decimal> GrossProceedsAmount { get; set; }
        public int? EventCode { get; set; }
        public string StatementDescription { get; set; }
        public string ChargeNetParticipants { get; set; }
        public Nullable<int> NumberOfMailDays { get; set; }
        public Nullable<int> LineNumber { get; set; }
        public string BonusLabel1 { get; set; }
        public string BonusLabel2 { get; set; }
        public string BonusLabel3 { get; set; }
        public Nullable<int> BonusItemCode { get; set; }
        public Nullable<int> ParticipantStkRoleId { get; set; }
        public Nullable<int> BreakevenStatementId { get; set; }
        public Nullable<bool> PaymentTypeInd { get; set; }
        public Nullable<bool> PaidInd { get; set; }
        public Nullable<int> AdvanceTypeCode { get; set; }
        public Nullable<bool> ChargeNetPartInd { get; set; }

        public bool? DateIndicator { get; set; }
        public int BonusDateItemCode { get; set; }
        public string BonusDateConstant { get; set; }
        public int? PlusNbrOfYears { get; set; }
        public int? PlusNbrOfMonths { get; set; }
        public int? PlusNbrOfDays { get; set; }
        public int? EveryNbrOfYears { get; set; }
        public int? EveryNbrOfMonths { get; set; }
        public int? EveryNbrOfDays { get; set; }
        public string BonusDateOprerator { get; set; }
        public decimal? MaxBonusAmt { get; set; }
        public string CommonCode2 { get; set; }
    }

    #region Participant Share
    public class StmtWizardPartShareBase : StmtWizardCommonEntity
    {
        public decimal? FromGrossProceedsAmount { get; set; }
        public decimal? ToGrossProceedsAmount { get; set; }
        public int? ParticipantShareId { get; set; }
        public decimal? ParticipantSharePercent { get; set; }
        public int Indicator { get; set; }
        public decimal? OverAmount { get; set; }
        public decimal? PaidEveryAmount { get; set; }
        public decimal? ParticipantAmount { get; set; }
    }

    public class StmtWizardPartShareGridModel : StmtWizardPartShareBase
    {
        public string StatementDesc { get; set; }
        public string FromActionCode { get; set; }
        public decimal? FromPlusAmout { get; set; }
        public string StatementDesc1 { get; set; }
        public string ToActionCode { get; set; }
        public decimal? ToPlusAmount { get; set; }
        public string LineNumber { get; set; }
        public string LabelLine1 { get; set; }
        public string Item { get; set; }
        public int? BreakevenStmtId { get; set; }
    }

    public class StmtWizardPartShareEntity : StmtWizardPartShareBase
    {
        public Nullable<int> FromBreakevenStatementId { get; set; }
        public string FromActionCode { get; set; }
        public Nullable<decimal> FromPlusAmount { get; set; }
        public Nullable<int> ToBreakevenStatementId { get; set; }
        public string ToActionCode { get; set; }
        public Nullable<decimal> ToPlusAmount { get; set; }
        public string LabelLine1 { get; set; }
        public string LabelLine2 { get; set; }
        public string LabelLine3 { get; set; }
        public string ItemCode { get; set; }
        public Nullable<int> BreakevenStatementId { get; set; }
        public string StatementItemDesc { get; set; }
        public decimal? ParticipantShareAmount { get; set; }
        public string StatementId { get; set; }
    }
    #endregion

    public class StmtWizardFinalizeEntity : StmtWizardCommonEntity
    {
        public bool CheckedIndicator { get; set; }
        public string Statement { get; set; }
        public string NetGrossIndicator { get; set; }
        public string ParticipantName { get; set; }
        public string ObligationIndicator { get; set; }
        public int StmtId { get; set; }
        public int NewStmtId { get; set; }
        public string StmtDeleteList { get; set; }
        public string BreakevenContractIndicator { get; set; }
        public int ContractId { get; set; }
    }

    public class StmtWizardTVAssignTemplatesEntity : StmtWizardCommonEntity
    {
        public string TVOptionCode { get; set; }
        public int TVSeriesTemplateId { get; set; }
        public string StmtDescription { get; set; }
        public int? NumberOfSummaryStmts { get; set; }
        public int? TVSummaryTemplateId { get; set; }
        public int? NumberOfSeasonStmts { get; set; }
        public int? TVSeasonTemplateId { get; set; }
        public int FeeTemplateId { get; set; }
    }

    public class StmtWizardTVStmtEntity : StmtWizardCommonEntity
    {
        public int StmtId { get; set; }
        public string StmtTypeCode { get; set; }
        public int? LikeStmtId { get; set; }
        public int? SameAsStmtId { get; set; }
        public int? RollUpStmtId { get; set; }
        public int? PrevRollUpStmtId { get; set; }
        public decimal? HVRoyaltySellthruPct { get; set; }
        public decimal? HVRoyaltyRentalPct { get; set; }
        public int? ActualStmtId { get; set; }
        public int? WizardStmtProductsId { get; set; }
        public int? ProductId { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public int? MajorSort { get; set; }
        public int ObligationNbr { get; set; }
        public string StmtDescription { get; set; }
        public string SameAs { get; set; }
        public string RollUp { get; set; }
        public string ProductTitle { get; set; }
    }

    public class StmtWizardContractStmtEntityTV : BaseEntity
    {
        public int WizardTvStmtId { get; set; }
        public int StmtId { get; set; }
        public string StmtTypeCode { get; set; }
        public string LikeStmtId { get; set; }
        public string SameAsStmtId { get; set; }
        public int RollUpStmtId { get; set; }
        public int PrevRollUpStmtId { get; set; }
        public decimal? HvRoyaltySellthruPct { get; set; }
        public decimal? HvRoyaltyRentalPct { get; set; }
        public int ActualStmtId { get; set; }
        public int WizardStmtProductsId { get; set; }
        public int ProductId { get; set; }
        public string EffDate { get; set; }
        public string ExpDate { get; set; }
        public int MajorSort { get; set; }
        public string ObligationNbr { get; set; }
        public string StmtDesc { get; set; }
        public string SameAs { get; set; }
        public int? RollUp { get; set; }
        public string ProductTitle { get; set; }
        public Nullable<decimal> AllocPct { get; set; }
        public Nullable<decimal> StmtPct { get; set; }
        public Nullable<decimal> ActualPct { get; set; }
        public string LikeStmt { get; set; }
        public string FeeTemplate { get; set; }
        public int WizardInterestItemId { get; set; }
        public int WizardId { get; set; }
        public int FeeTemplateId { get; set; }

    }

    #region TV Update Recent
    public class StmtWizardTVUpdatePercentBaseEntity : BaseEntity
    {
        public int WizardTvStmtId { get; set; }
        public int WizardStmtProductsId { get; set; }
        public int StmtTemplate { get; set; }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public decimal? AllocPct { get; set; }
        public Nullable<decimal> StmtPct { get; set; }
        public Nullable<decimal> ActualPct { get; set; }
        public string AllocPctItemCd { get; set; }
        public string ProdPctStr { get; set; }
    }

    public class StmtWizardTVUpdatePercentEntity : BaseEntity
    {
        public int? WizardTvStmtId { get; set; }
        public List<StmtWizardTVUpdatePercentBaseEntity> StmtWizardTVUpdatePercentEntityList { get; set; }
    }
    #endregion

    public class StmtWizardTVProductAssignEntity : BaseEntity
    {
        public StmtWizardTVProductAssignEntity()
        {
            AssignRemoveDetail = new List<ProductBaseEntity>();
        }
        public List<ProductBaseEntity> AssignRemoveDetail { get; set; }
        public int ContractId { get; set; }
        public int WizardTVStmtId { get; set; }
        public int? SeasonProductId { get; set; }
        public string Indicator { get; set; }
        public int WizardId { get; set; }
        public int AssignProductId { get; set; }
        public int UnassignProductId { get; set; }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
    }

    public class StmtWizardTVUpdateInterestEntity : StmtWizardCommonEntity
    {
        public int WizardInterestItemId { get; set; }
        public int? VersionId { get; set; }
        public int? StmtId { get; set; }
        public string ItemCode { get; set; }
        public string StmtItemDescription { get; set; }
        public int? ItemCategoryCode { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public int? CompanyStkRoleId { get; set; }
        public int? ReportFormatCode { get; set; }
        public int? InterestFormulaMidInd { get; set; }
        public int? DaysInYearInd { get; set; }
        public int? FinancialIndexCode { get; set; }
        public int? IndexRateFreqCode { get; set; }
        public int? IndexRateSourceCode { get; set; }
        public decimal? FlatRate { get; set; }
        public string MarginOperator1 { get; set; }
        public decimal? MarginRate1 { get; set; }
        public string MarginOperator2 { get; set; }
        public decimal? MarginRate2 { get; set; }
        public decimal? MinimumRate { get; set; }
        public decimal? MaximumRate { get; set; }
        public decimal? MaxRate1 { get; set; }
        public decimal? MaxRate2 { get; set; }
        public string MaxOperator1 { get; set; }
        public string MaxOperator2 { get; set; }
        public string AdjRate { get; set; }
        public string DirectCost { get; set; }
        public string DirectCostAdj { get; set; }
        public string DirectCostAdmFee { get; set; }
        public string GrossPart { get; set; }
        public bool IncludeGrossPartInd { get; set; }
        public string GrossPartAdmFee { get; set; }
        public string ProducerShare { get; set; }
        public string ProducerShareAdj { get; set; }
        public string TermDealCostsNoInt { get; set; }
        public string OverBudgetCostNoInt { get; set; }
        public string CorporateName { get; set; }
        public string CommonCode { get; set; }
        public bool ExcludeInd { get; set; }
        public bool TotalOnlyInd { get; set; }
        public string DirectCostAdmRate { get; set; }
        public string GrossPartAdmRate { get; set; }
        public string TermDealCosts { get; set; }
        public string TermDealAdmFee { get; set; }
        public string TermDealAdmRate { get; set; }
        public bool IncludeDirectCostInd { get; set; }
        public bool IncludeDirectCostFeeInd { get; set; }
        public bool IncludeGrossPartFeeInd { get; set; }
        public bool IncludeTermDealInd { get; set; }
        public bool IncludeTermDealFeeInd { get; set; }
        public bool RecoupInd { get; set; }
        public string RecoupedDate { get; set; }
        public bool TVInd { get; set; }
        public bool RevertToTemplate { get; set; }
    }
}