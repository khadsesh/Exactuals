using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    #region Setup Contract Hierarchy
    public class SetupContractHierarchyEntity : BaseEntity
    {
    }

    public class SetupContractHierarchyTreeModel : TreeNodeEntity
    {
        public SetupContractHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public string ParticipantStkRoleId { get; set; }
        public int StmtSequenceNumber { get; set; }
        public int? GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? ParDeptCode { get; set; }
        public int? ParJobCategoryCode { get; set; }
        public int? PayeeId { get; set; }
    }
    #endregion

    public class SetupContractStmtFrequencyEntity : BaseEntity
    {
        public string FirstStmtDetail { get; set; }
        public string ContractGroupDesc { get; set; }
        public string CalcSource { get; set; }
        public string StmtFrequency { get; set; }
        public string DayId { get; set; }
        public int BeginIndicator { get; set; }
        public int? DaysDue { get; set; }
        public int ContractId { get; set; }
        public string Indicator { get; set; }
        public string CommonCode { get; set; }
        public int? StmtfrequencyCode { get; set; }
        public string NumberOfPeriod { get; set; }
        public int? Updatedate { get; set; }
        public int Groupid { get; set; }
        public int? StmtFrequencyOld { get; set; }
        public string DayIdOld { get; set; }
        public int? LastIndicator { get; set; }
    }

    #region Setup Contract History
    public class SetupContractHistoryEntity : SetupContractHistoryCommonEntity
    {
        public string ExecutedDate { get; set; }
        public string ActivityExecutedBy { get; set; }
        public string ToUser { get; set; }
        public string PeriodEndDate { get; set; }
        public string Status { get; set; }
        public string RoutingHistoryDesc { get; set; }
        public bool DescendingIndicator { get; set; }
    }

    public class SetupContractHistoryReportEntity : SetupContractHistoryCommonEntity
    {
        public SetupContractHistoryReportEntity()
        {
            this.SetupContractHistoryReportDetail = new List<SetupContractHistoryReportDetailEntity>();
            this.SetupContractHistoryReportHeader = new List<SetupContractHistoryReportHeaderEntity>();
        }
        public List<SetupContractHistoryReportDetailEntity> SetupContractHistoryReportDetail { get; set; }
        public List<SetupContractHistoryReportHeaderEntity> SetupContractHistoryReportHeader { get; set; }
    }

    public class SetupContractHistoryReportHeaderEntity : SetupContractHistoryCommonEntity
    {
        public string ContractGroupDesc { get; set; }
        public string ProductTitle { get; set; }
        public string ReleaseDate { get; set; }
    }

    public class SetupContractHistoryReportDetailEntity : SetupContractHistoryCommonEntity
    {
        public string ContractNumber { get; set; }
        public string Participant { get; set; }
        public string Period { get; set; }
        public string ExecutedDate1 { get; set; }
        public string AssigneeUser { get; set; }
        public string ActionDescription { get; set; }
        public string ActivityExecutedByUserid { get; set; }
        public string ExecutedDate2 { get; set; }
    }

    public class SetupContractHistoryCommonEntity : BaseEntity
    {
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
    }
    #endregion

    #region Setup Contract Stmt Processing Order
    public class SetupContractStmtProcOrderEntity : BaseEntity
    {
        public string ObligationNumber { get; set; }
        public string ContractGroupDescription { get; set; }
        public int ProcessSequenceNumber { get; set; }
        public string ParticipantDescription { get; set; }
        public string StatementDescription { get; set; }
        public int? ContractId { get; set; }
        public int StatementId { get; set; }
        public int? ContractGroupId { get; set; }
        public string NetGrossType { get; set; }
        public string BreakType { get; set; }
        public string SystemCodeDescription { get; set; }
        public string StringSequence { get; set; }
        public int? StakeHolderRoleId { get; set; }
        public int? ProductId { get; set; }
        public List<AssignRemoveEntity> AssignRemoveEntity { get; set; }
    }

    public class AssignRemoveEntity
    {
        public string AssignGroupId { get; set; }
        public string AssignStatementNumber { get; set; }
        public string UnAssignGroupId { get; set; }
        public string UnAssignStatementNumber { get; set; }
        public bool Mode { get; set; }
    }
    #endregion

    #region Setup Contract TerritoryHierarchy
    public class TerritoryHierarchyEntity : BaseEntity
    {
        public string NodeId { get; set; }
        public string NodeId1 { get; set; }
        public string NodeParentId { get; set; }
        public string NodeParentId1 { get; set; }
        public int? ContractId { get; set; }
        public string RootTerritoryCode { get; set; }
        public string nodeDescription { get; set; }
        public string TerritoryCode { get; set; }
        public string RootTerritory { get; set; }
        public string TerritoryTypeCode { get; set; }
        public string MoveCopyIndicator { get; set; }
        public int? LevelNo { get; set; }
        public string Mode { get; set; }
        public string ShortName { get; set; }
        public string LongName { get; set; }
        public string ContractGroupDesc { get; set; }
        public string ContractGroupNumber { get; set; }
        public string TerrTemplateDescription { get; set; }
        public string LanguageCode { get; set; }
        public string ParentTerrCode { get; set; }
        public string ParentLevelNumber { get; set; }
        public int? TerrTemplateId { get; set; }
        public string TerritoryTypeDesc { get; set; }
    }

    public class TerritoryHierarchyTreeModel : TreeNodeEntity
    {
        public TerritoryHierarchyTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string LanguageCode { get; set; }
        public int ContractId { get; set; }
        public string RootTerritory { get; set; }
        public string RootTerritoryCode { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryTypeCode { get; set; }
        public string No_column_name1 { get; set; }
        public int? TerrTemplateId { get; set; }
    }
    #endregion

    public class SetupContractStmtCopyEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public string NewStmtName { get; set; }
        public string ContractName { get; set; }
        public int GroupId { get; set; }
        public string GroupName { get; set; }
        public bool OrientationIndex { get; set; }
        public bool SelectionIndex { get; set; }
        public int? ExistingStmtId { get; set; }
        public int? StmtNbr { get; set; }
        public bool CopyProducts { get; set; }
        public bool CopyAdjustments { get; set; }
        public bool CopyConversion { get; set; }
        public bool CopyIncExc { get; set; }
        public bool CopyFee { get; set; }
        public bool PaperSizeIndex { get; set; }
        public bool ProrateExpensesIndex { get; set; }
        public bool MultiProductIndex { get; set; }
        public bool RollPartyIndex { get; set; }
        public bool StmtNbrIndex { get; set; }
        public int CopyContractIndex { get; set; }
        public char PAction { get; set; }
        public bool ReconRptIndex { get; set; }
        public bool TotalColmVisibleIndex { get; set; }
        public bool DrilldownRptIndex { get; set; }
        public bool ReconRptMultiProductIndex { get; set; }
        public bool ITD { get; set; }
        public bool CurrentPeriod { get; set; }
        public bool Collapse { get; set; }
    }

    public class SetupContractCommentsEntity : BaseEntity
    {
        public int GroupCommentId { get; set; }
        public int GroupId { get; set; }
        public string PeriodEndDate { get; set; }
        public string Status { get; set; }
        public string CommentDescription { get; set; }
        public string CreatedDateFrom { get; set; }
        public string CreatedDateTo { get; set; }
        public string DayIdFrom { get; set; }
        public string DayIdTo { get; set; }
        public string RevisedDateFrom { get; set; }
        public string RevisedDateTo { get; set; }
        public string Reason { get; set; }
        public int? ReasonCode { get; set; }
        public string ContractGroupDescription { get; set; }
    }

    #region Setup Contract Main
    public class SetupContractEntity : BaseEntity
    {
        public string NodeType { get; set; }
        public int GroupId { get; set; }
        public int? ContractId { get; set; }
        public string NodeId { get; set; }
        public int? NodeId1 { get; set; }
        public int? NodeParentId1 { get; set; }
        public string DisplayTitlesLevel { get; set; }
        public string CalledFrom { get; set; }
        public int? StatementId { get; set; }
        public GroupEntity GroupEntity { get; set; }
        public AbstractEntity AbstractEntity { get; set; }
        public OverrideRouteEntity OverrideRouteEntity { get; set; }
        public StmtEntity StmtEntity { get; set; }
        public ContractEntity ContractEntity { get; set; }
        public RevisionEntity RevisionEntity { get; set; }
        public PayeeEntity PayeeEntity { get; set; }
        public ContractProductEntity ContractProductEntity { get; set; }
        public CCsEntity CCsEntity { get; set; }
        public GroupProductEntity GroupProductEntity { get; set; }
        public BCCEntity BCCEntity { get; set; }
        public FSOEntity FSOEntity { get; set; }
        public ParticipantEntity ParticipantEntity { get; set; }
    }

    public class GroupEntity : BaseEntity
    {
        public string ContractGroupCode { get; set; }
        public string ContractGroupDescription { get; set; }
        public int ParticipationDepartmentCode { get; set; }
        public Nullable<int> GroupStatusCode { get; set; }
        public string AbstractUrl { get; set; }
        public bool ASRIndicator { get; set; }
    }

    public class AbstractEntity : BaseEntity
    {
        public string FilePath { get; set; }
        public string FileName { get; set; }
        public string Action { get; set; }
        public int? ContractId { get; set; }
        public string AbstractURL { get; set; }
        public string FileContent { get; set; }
    }

    public class OverrideRouteEntity : BaseEntity
    {
        public int GroupId { get; set; }
        public string PeriodEnd { get; set; }
        public string ContractGroup { get; set; }
        public string OTSGroup { get; set; }
        public string CurrentRoute { get; set; }
        public string CurrentIndicator { get; set; }
        public int ChangeOTSIndicator { get; set; }
        public int? OTSIndicator { get; set; }
        public string ActionType { get; set; }
    }

    public class StmtEntity : BaseEntity
    {
        public int? ContractGroupNumber { get; set; }
        public int? ContractNumber { get; set; }
        public int? StatementNumber { get; set; }
        public int? ExhibitContractGroup { get; set; }
        public int? ExhibitContractNumber { get; set; }
        public int? ExhibitStatementNumber { get; set; }
        public int? StatementTypeCode { get; set; }
        public string ObligationNumber { get; set; }
        public int? ExistStatementId { get; set; }
        public int ProductIndicator { get; set; }
        public int AdjustmentIndicator { get; set; }
        public int ConversionIndicator { get; set; }
        public int IncrementIndicator { get; set; }
        public int FeeIndicator { get; set; }
        public int CopyContractIndicator { get; set; }
        public int? NewStatementId { get; set; }
        public int StatementId { get; set; }
        public Nullable<int> ExhibitGroupId { get; set; }
        public Nullable<int> ExhibitContractId { get; set; }
        public string DealType { get; set; }
        public string StmtTypeCode { get; set; }
        public string DisableProrateIndicator { get; set; }
        public Nullable<int> ActEpisodeCount { get; set; }
        public Nullable<int> AutocreateGetcellCode { get; set; }
        public string Autocreate { get; set; }
        public int EsdStatementReportIndicator { get; set; }
        public int? SelectionIndicator { get; set; }
        public string StatementDescription { get; set; }
        public string OldObligationNumber { get; set; }
        public int? FontCode { get; set; }
        public int? FontStyleCode { get; set; }
        public int? FontColorCode { get; set; }
        public int? FontSizeCode { get; set; }
        public int? HorizontalAlignmentCode { get; set; }
        public int? VerticalAlignmentCode { get; set; }
        public int OrientationIndicator { get; set; }
        public int? StatementSequenceNumber { get; set; }
        public int? FeeTemplateId { get; set; }
        public int? StatementCategoryCode { get; set; }
        public string PropertyTitleOverride { get; set; }
        public string ExistsIndicator { get; set; }
        public int? StatementActivityCode { get; set; }
        public string NetGrossIndicator { get; set; }
        public int? TriggerStatementId { get; set; }
        public string BreakEvenIndicator { get; set; }
        public int? LikeStatementId { get; set; }
        public int PaperSizeIndicator { get; set; }
        public bool? MultiProductIndicator { get; set; }
        public int? ProductsPerPage { get; set; }
        public int MultiProductSortIndicator { get; set; }
        public bool? Roll3rdPartyIndicator { get; set; }
        public string ContractTypeOverride { get; set; }
        public bool? StatementNumberIndicator { get; set; }
        public int? OverEpisodeCount { get; set; }
        public bool? ReconReportIndicator { get; set; }
        public bool? TotalColumnVisibleIndicator { get; set; }
        public bool? DrilldownReportIndicator { get; set; }
        public bool? ReconReportMultiProductIndicator { get; set; }
        public bool Itd { get; set; }
        public bool? CurrentPeriod { get; set; }
        public bool? Collapse { get; set; }
        public int? StatementPackageCode { get; set; }
        public bool? ProrateExpensesIndicator { get; set; }
    }

    public class ContractEntity : BaseEntity
    {
        public int? ParticipationDepartmentCode { get; set; }
        public int? ProductCount { get; set; }

        public int? TerritoryTemplateId { get; set; }
        public int? ParticipationDealTypeCode { get; set; }
        public int? ParticipationContractTypeCode { get; set; }
        public int? FinancialStatusCode { get; set; }
        public Boolean ExhibitIndicator { get; set; }
        public Boolean PriorityIndicator { get; set; }
        public Boolean AuditIndicator { get; set; }
        public Boolean LitigationIndicator { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpireDate { get; set; }
        public string DayId { get; set; }
        public int? DaysBeforePenalty { get; set; }
        public string CalculationSourceCode { get; set; }
        public int? StmtFrequencyCode { get; set; }
        public int? ReponsibleParticipationDeptarmentCode { get; set; }
        public int? SkillLevelCode { get; set; }
        public Boolean ExecutedIndicator { get; set; }
        public int? CrcyCode { get; set; }
        public int? CompanystakeholderRoleId { get; set; }
        public int? DivisionCode { get; set; }
        public int? BehalfCode { get; set; }
        public string Sname { get; set; }
        public Boolean DeemedParticipationIndicator { get; set; }
        public int? DeemedRoleCode { get; set; }
        public decimal? DeemedPreBreakPct { get; set; }
        public decimal? DeemedPostBreakPct { get; set; }
        public decimal? DeemedInitialComp { get; set; }
        public int? ExhibitTypeCode { get; set; }
        public string AssigneeUserId { get; set; }
        public string Photoplay { get; set; }
        public int? NumberOfBeakevens { get; set; }
        public int? ContractStatusCode { get; set; }
        public int? LikeContractId { get; set; }
        public string DisableIndicator { get; set; }
        public string AbstractUrl { get; set; }
        public int? ParticipationGroupTypeCode { get; set; }
        public string ContractName { get; set; }
        public int? SapGlCode { get; set; }
        public string MpmNumber { get; set; }
        public int? MpmNumberOption { get; set; }
        public int? ValidatedBrief { get; set; }
    }

    public class RevisionEntity : BaseEntity
    {
        public string RevisionDate { get; set; }
        public string RevisionSource { get; set; }
        public string RevisionDesc { get; set; }
    }

    public class PayeeEntity : BaseEntity
    {
        public string PayeeName { get; set; }
        public Nullable<int> TaxId { get; set; }
        public string PayeeTypeCode { get; set; }
        public string StatementStakeholdername { get; set; }
        public string StatementCOAddressLine1 { get; set; }
        public string StatementCOAddressLine2 { get; set; }
        public string StatementCOAddressLine3 { get; set; }
        public string PaymentCOAddressLine1 { get; set; }
        public string PaymentCOAddressLine2 { get; set; }
        public string PaymentCOAddressLine3 { get; set; }
        public string PaymentStakeholderMailName { get; set; }
        public string PaymentContactName { get; set; }
        public string StatementContact { get; set; }
        public string ParticipantName { get; set; }
        public string ParentPayeeName { get; set; }
        public Nullable<int> StakeholderId1 { get; set; }
        public Nullable<int> StakeholderRoleCode1 { get; set; }
        public Nullable<int> StakeholderId2 { get; set; }
        public Nullable<int> StakeholderRoleCode2 { get; set; }
        public Nullable<int> StakeholderId3 { get; set; }
        public Nullable<int> StakeholderRoleCode3 { get; set; }
        public string SAPVendorId { get; set; }
        public Nullable<int> ParticipantId { get; set; }
        public Nullable<int> PayeeIdParent { get; set; }
        public Nullable<int> PayeeStakeholderRoleId { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public Nullable<int> PaymentDeliveryCode { get; set; }
        public Nullable<int> PaymentMethodCode { get; set; }
        public Nullable<int> CurruncyCode { get; set; }
        public string WireABANumber { get; set; }
        public string WireAccountNumber { get; set; }
        public Nullable<int> StatementMailStakeholderRoleId { get; set; }
        public Nullable<int> StatementContactStakeholderRoleId { get; set; }
        public Nullable<int> PaymentMailStakeholdeRoleId { get; set; }
        public Nullable<int> PaymentContactStakeholderRoleId { get; set; }
        public Nullable<int> StatementMailAddressId { get; set; }
        public Nullable<int> StatementContactAddressId { get; set; }
        public Nullable<int> PaymentMailAddressId { get; set; }
        public Nullable<int> PaymentContactAddressId { get; set; }
        public Boolean PaymentHoldIndicator { get; set; }
        public string PaymentHoldcomment { get; set; }
        public string PayeeItemCode { get; set; }
        public Nullable<int> PayeeStakeholderRoleIdold { get; set; }
        public Nullable<decimal> Payeepct { get; set; }
        public Nullable<int> PaymentDueDateMethodCode { get; set; }
        public Boolean SingleCheckIndicatorDefault { get; set; }
        public Nullable<int> StatementDeliveryMethodCode { get; set; }
        public Nullable<int> PaymentDeliveryMethodCode { get; set; }
        public Nullable<int> StatementContactEmailId { get; set; }
        public Nullable<int> PaymentContactEmailId { get; set; }
        public Nullable<int> CLTemplateCode { get; set; }
        public Nullable<int> CLEBSCSigCode { get; set; }
        public Nullable<int> CLOnBehalfCode { get; set; }
        public Nullable<int> EmployeeId { get; set; }
        public string EmployeeClass { get; set; }
        public Nullable<int> EmployeerCode { get; set; }
        public string Company { get; set; }
        public Nullable<int> TaxFormCode { get; set; }
        public Nullable<int> PayTaxCode { get; set; }
    }

    public class CCsEntity : BaseEntity
    {
        public int StakeholderId { get; set; }
        public string ContractGroupDesc { get; set; }
        public string AreaCode { get; set; }
        public int GroupId { get; set; }
        public int Jobcode { get; set; }
        public int Contractid { get; set; }
        public int Participantstkroleid { get; set; }
        public string ParticipantName { get; set; }
        public string PayeeName { get; set; }
        public string CCName { get; set; }
        public int CCStakeholderId { get; set; }
        public int? AddrId { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public int PayeeId { get; set; }
        public string AddrLine1 { get; set; }
        public string AddrLine2 { get; set; }
        public string AddrLine3 { get; set; }
        public int? CCcontactstkroleId { get; set; }
        public string ContactName { get; set; }
        public int? CCContactMailAddrId { get; set; }
        public string CaddrLine1 { get; set; }
        public string CaddrLine2 { get; set; }
        public string CaddrLine3 { get; set; }
        public string ObligationNo { get; set; }
        public string CCDeliveryMethodCode { get; set; }
        public string EmailAddr { get; set; }

    }

    public class BCCEntity : BaseEntity
    {
        public int? BCCId { get; set; }
        public int ParticipantId { get; set; }
        public string StakeholderName { get; set; }
        public int StakeholderRoleId { get; set; }
        public int? StakeholderAddressId { get; set; }
        public string AddressLine1 { get; set; }
        public string AddressLine2 { get; set; }
        public string AddressLine3 { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
    }

    public class FSOEntity : BaseEntity
    {
        public int ObligationNumber { get; set; }
        public string ContractGroupDescription { get; set; }
        public int AreaCode { get; set; }
        public int JobCode { get; set; }
        public int ContractId { get; set; }
        public string Name { get; set; }
        public int FSOId { get; set; }
        public int ParentFSOId { get; set; }
        public string ReportsTo { get; set; }
        public int ParticipantStakeRoleId { get; set; }
        public int ParticipationId { get; set; }
        public string CreatedBy { get; set; }
        public string ParticipantName { get; set; }
        public int StakeholderRoleId { get; set; }
        public int JobCategoryCode { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public Boolean StatementDisplayIndicator { get; set; }
    }

    public class ProductBaseEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpirationDate { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public string ExpirationDateFormatted { get; set; }
        public decimal AllocatedPercent { get; set; }
        public int GroupId { get; set; }
        public int ContractId { get; set; }
        public Boolean ApplyToAllIndicator { get; set; }
        public string Status { get; set; }
    }

    public class GroupProductEntity : ProductBaseEntity
    {
        public string ContractGroupDesc { get; set; }
        public string MultipleProductHeading { get; set; }
        public int? ReportAsProductId { get; set; }
    }

    public class ContractProductEntity : ProductBaseEntity
    {
        public ContractProductEntity()
        {
            AssignRemoveDetail = new List<ProductBaseEntity>();
        }
        public List<ProductBaseEntity> AssignRemoveDetail { get; set; }
    }
    #endregion

    public class ContractParticipationDetail : BaseEntity
    {
        public string Name { get; set; }
        public string BuyOutdate { get; set; }
        public int ParticipantStkRoleId { get; set; }
        public string AreaCode { get; set; }
        public int GroupId { get; set; }
        public string JobCode { get; set; }
        public int ContractId { get; set; }
        public int PartJobCategoryCode { get; set; }
        public string ContractGroupNumber { get; set; }
        public string ObligationNumber { get; set; }
    }

    public class ContractParticipationFlag
    {
        public Nullable<int> Count { get; set; }
        public string ExistsFlag { get; set; }
        public string OnlyPart { get; set; }
    }

    public class ContractRouteStatus : BaseEntity
    {
        public string DBFlag { get; set; }
        public string RouteStatus { get; set; }
        public int ContractId { get; set; }
    }

    public class SetupContractCopyContractEntity : BaseEntity
    {
        public int ContractGroupId { get; set; }
        public int DestinationContractGroupId { get; set; }
        public int ContractId { get; set; }
        public string EffectiveDateFormatted { get; set; }
        public int? TerrTemplateId { get; set; }
        public string FirstStmtDateFormatted { get; set; }
        public int? InitFrequency { get; set; }
        public int? FinancialStatus { get; set; }
        public int? ParticipantStakholderId { get; set; }
        public int? RoleID { get; set; }
        public bool CopyConProducts { get; set; }
        public bool CopyConParticipants { get; set; }
        public bool CopyStmtProducts { get; set; }
        public bool CopyStmtAdjustments { get; set; }
        public bool CopyStmtConversion { get; set; }
        public bool CopyStmtStatementIncExcl { get; set; }
        public bool CopyStmtFeeOverrides { get; set; }
        public int ApplicationId { get; set; }
        public int? Count { get; set; }
    }

    public class SetupContractSnapshotEntity : BaseEntity
    {
        public int SectionId { get; set; }
        public string SectionCode { get; set; }
        public int IncludeIndicator { get; set; }
        public string SectionName { get; set; }
    }

    public class ParticipantEntity : BaseEntity
    {
        public string Name { get; set; }
        public string BuyoutDate { get; set; }
        public int ParticipantStakeRoleId { get; set; }
        public string AreaCode { get; set; }
        public int GroupId { get; set; }
        public int JobCode { get; set; }
        public int? ContractId { get; set; }
        public int PartJobCategoryCode { get; set; }
        public string ContractGroupNumber { get; set; }
        public string ObligationNumber { get; set; }
        public int NoofParticipants { get; set; }
        public string AllParticipantshaveBuyoutDate { get; set; }
        public string OnlyCurrentParthasnoBuyoutDate { get; set; }
    }
}