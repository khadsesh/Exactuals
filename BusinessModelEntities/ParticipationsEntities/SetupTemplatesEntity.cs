using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class SetupTempFeeTemplateEntity : BaseEntity
    {
        public string ActionType { get; set; }
        public int FeeTemplateId { get; set; }
        public string FeeTemplateDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int TerritoryTemplateId { get; set; }
        public bool? DefaultFeeTemplateIndicator { get; set; }
    }

    public class SetupTempTerrTemplateEntity : BaseEntity
    {
        public string ListNull { get; set; }
        public int TerritoryTemplateId { get; set; }
        public string TerritoryTemplateDescription { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public int ApplicationId { get; set; }
        public bool SaveAs { get; set; }
    }

    public class SetupTempStmtTemplateWizardOrderEntity : BaseEntity
    {
        public int StmtId { get; set; }
        public int VersionId { get; set; }
        public string StmtItemDescription { get; set; }
        public int WizardSequenceNumber { get; set; }
        public string StringSequence { get; set; }
    }

    public class SetupTempListMgmtExceptionReportEntity : BaseEntity
    {
        public string StatementNumber { get; set; }
        public string ContractNumber { get; set; }        
        public string ContractGroupDescription { get; set; }
        public string Participant { get; set; }
        public string StatementDescription { get; set; }
        public int TemplateChgMgrDetailId { get; set; }
        public int TemplateChgMgrId { get; set; }
        public bool ExceptionIndicator { get; set; }
        public bool SelectedIndicator { get; set; }
        public int? ContractId { get; set; }
        public string ParentTerritoryCode { get; set; }
        public string ChildTerritoryCode { get; set; }
        public int? StatementId { get; set; }
        public int? VersionId { get; set; }
        public string RepSection { get; set; }
        public int Sort { get; set; }
        public int? Sort2 { get; set; }
        public int? Sort3 { get; set; }
        public string ItemDescription { get; set; }
        public string Itemcode { get; set; }
        public string ItemCategory { get; set; }
        public string Effectivedate { get; set; }
        public string Expirationdate { get; set; }
        public bool? ExcludeFromCalcIndicator { get; set; }
        public bool? TotalOnlyIndicator { get; set; }
        public bool? WizardIndicator { get; set; }
        public string RepeatAsSchAcolumn { get; set; }
        public string DbLocationcode { get; set; }
        public string Mode { get; set; }
        public string Column01 { get; set; }
        public string Column02 { get; set; }
        public string Column03 { get; set; }
        public string Column04 { get; set; }
        public string Column05 { get; set; }
        public string Column06 { get; set; }
        public string Column07 { get; set; }
        public string Column08 { get; set; }
        public string Column09 { get; set; }
        public string Column10 { get; set; }
        public string Column11 { get; set; }
        public string Column12 { get; set; }
        public string Column13 { get; set; }
        public string Column14 { get; set; }
        public string Column15 { get; set; }
        public string Column16 { get; set; }
        public string Column17 { get; set; }
        public string Column18 { get; set; }
        public string Column19 { get; set; }
        public string Column20 { get; set; }
        public string Column21 { get; set; }
        public string Column22 { get; set; }
        public string Column23 { get; set; }
        public string Column24 { get; set; }
        public string Column25 { get; set; }
        public string Column26 { get; set; }
        public string Column27 { get; set; }
        public string Column28 { get; set; }
        public string Column29 { get; set; }
        public string Column30 { get; set; }
        public string Column31 { get; set; }
        public string Column32 { get; set; }
        public string Column33 { get; set; }
        public string Column34 { get; set; }
        public string Column35 { get; set; }
        public string Column36 { get; set; }
        public string Column37 { get; set; }
        public string Column38 { get; set; }
        public string Column39 { get; set; }
        public string Column40 { get; set; }
        public string ItemCategoryDescription { get; set; }
        public int MajorSort { get; set; }
        public string ChangeDescription { get; set; }
        public string ExistItemCode { get; set; }
        public string NewItemCode { get; set; }
        public bool IncludeExcCompareIndicator { get; set; }
        public bool IncludeExcUpdateIndicator { get; set; }
        public bool MinMaxCompareIndicator { get; set; }
        public bool MinMaxUpdateIndicator { get; set; }
        public string CellRowLabel { get; set; }
        public string CellColumnLabel { get; set; }
        public string CellItemCode { get; set; }
        public int? CellRowNumber { get; set; }
        public int? ColumnSequenceNumber { get; set; }
        public bool ColIncExcCompareIndicator { get; set; }
        public bool ColIncExcUpdateIndicator { get; set; }
        public bool MatchesAreExcepIndicator { get; set; }
        public string TerritoryName { get; set; }
        public string ExistingTerritoryCode { get; set; }
        public bool? NewTerritoryCode { get; set; }
        public string RefreshedBy { get; set; }
        public string RefreshedDate { get; set; }
        public string ChangesAppliedIndicator { get; set; }
        public bool PrintMinMaxHeader { get; set; }
        public bool PrintIncExcHeader { get; set; }
        public bool PrintDetail { get; set; }
        public string WizardIndicatorString { get; set; }
        public string ExcludeFromCalcIndicatorString { get; set; }
        public string SelectedIndicatorString { get; set; }
        public string ResultsIndicatorString { get; set; }
        public string NCONSTANT { get; set; }
        public string DCONSTANT { get; set; }
        public string SCONSTANT { get; set; }
    }

    public class SetupTempTerrTemplateMgmtEntity : BaseEntity
    {
        public int? TemplateChgMgrId { get; set; }
        public int? TerritoryTemplateId { get; set; }
        public int? StatementId { get; set; }
        public string ChangeDesc { get; set; }
        public int? ExceptionCount { get; set; }
        public string ExistItemCode { get; set; }
        public string NewItemCode { get; set; }
        public string CalledFrom { get; set; }
        public bool IncExcCompareIndicator { get; set; }
        public bool IncExcUpdateIndicator { get; set; }
        public bool MinMaxCompareIndicator { get; set; }
        public bool MinMaxUpdateIndicator { get; set; }
        public string CellRowLabel { get; set; }
        public string CellColumnLabel { get; set; }
        public string CellItemCode { get; set; }
        public int? CellRowNumber { get; set; }
        public int? ColumnSeqNumber { get; set; }
        public bool ColIncExcCompareIndicator { get; set; }
        public bool ColIncExcUpdateIndicator { get; set; }
        public bool MatchesAreExcepIndicator { get; set; }
        public string TerrName { get; set; }
        public string ExistTerrCode { get; set; }
        public string NewTerrCode { get; set; }
        public string RefreshedBy { get; set; }
        public string RefreshedDate { get; set; }
        public string ChangesAppliedIndicator { get; set; }
        public string WindowFlag { get; set; }
        public object FormatDynamicData { get; set; }
    }

    public class TerritoryShortEntity : BaseEntity
    {
        public int TerritoryTemplateId { get; set; }
        public string TerritoryCode { get; set; }
        public string ShortName { get; set; }
    }

    public class SetupTempTemplateListMgmtEntity : BaseEntity
    {
        public string ChangeDescription { get; set; }
        public string ExistItemCode { get; set; }
        public string NewItemCode { get; set; }
        public bool IncludeExcCompareIndicator { get; set; }
        public bool IncludeExcUpdateIndicator { get; set; }
        public bool MinMaxCompareIndicator { get; set; }
        public bool MinMaxUpdateIndicator { get; set; }
        public string CellRowLabel { get; set; }
        public string CellColumnLabel { get; set; }
        public string CellItemCode { get; set; }
        public int? CellRowNumber { get; set; }
        public int? ColumnSequenceNumber { get; set; }
        public bool ColIncExcCompareIndicator { get; set; }
        public bool ColIncExcUpdateIndicator { get; set; }
        public bool MatchesAreExcepIndicator { get; set; }
        public string TerritoryName { get; set; }
        public string ExistingTerritoryCode { get; set; }
        public string NewTerritoryCode { get; set; }
        public string RefreshedBy { get; set; }
        public string RefreshedDate { get; set; }
        public string ChangesAppliedIndicator { get; set; }
        public int? TotalRecCount { get; set; }
        public int? TemplateChgmgrDetailId { get; set; }
        public bool SelectedIndicator { get; set; }
        public bool SelectedIndicatorDB { get; set; }
        public string ContractGroupDesc { get; set; }
        public string ObligNbr { get; set; }
        public string ParticipantName { get; set; }
        public string StmtDesc { get; set; }
        public string AddedOn { get; set; }
        public bool ExceptionInd { get; set; }
        public int? ContractId { get; set; }
        public int? StmtId { get; set; }
        public int? MajorSort { get; set; }
        public string DisableSelectionInd { get; set; }
        public bool ShowExceptionsOnly { get; set; }
        public int? TemplateChgMgrId { get; set; }
        public string ContractStmtInd { get; set; }
        public string ProcMode { get; set; }
    }

    public class SetupTempFeeItemGridModel : BaseEntity
    {
        public string StmtItemCode { get; set; }
        public string ItemCode { get; set; }
        public string ItemDesc { get; set; }
        public string MfmCode { get; set; }
        public string R2mGroupCode { get; set; }
        public string ShortName { get; set; }
        public string PeriodBegin { get; set; }
        public string PeriodEnd { get; set; }
        public string FeePercent { get; set; }
        public int FeeTemplateId { get; set; }
        public int FeeId { get; set; }
        public string FeeNumerator { get; set; }
        public string FeeDenominator { get; set; }
    }

    public class SetupTempFeeItemEntity : BaseEntity
    {
        public string ItemCode { get; set; }
        public string ItemDesc { get; set; }
        public string TerrCode { get; set; }
        public string MfmCode { get; set; }
        public string R2mGroupCode { get; set; }
        public decimal? FeePercent { get; set; }
        public int FeeTemplateId { get; set; }
        public int FeeId { get; set; }
        public string TerrTypeCode { get; set; }
        public string ShortName { get; set; }
        public int TerrTemplateId { get; set; }
        public string StmtItemCode { get; set; }
        public int? FeeNumerator { get; set; }
        public int? FeeDenominator { get; set; }
        public string PeriodEndDate { get; set; }
    }
}