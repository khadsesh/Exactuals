using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class SetupAdjustmentReportBase : BaseEntity
    {
        public int GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? StmtId { get; set; }
        public int? DayId { get; set; }
        public string Message { get; set; }
    }

    public class SetupAdjustmentStmtEntity : SetupAdjustmentReportBase
    {
        public string PeriodEndDate { get; set; }
        public Boolean CurrentAdjustmentIndicator { get; set; }
        public string CalcStmtId { get; set; }
        public string FirstStmtDetail { get; set; }
        public string ExcludeExpired { get; set; }
        public string FromCalc { get; set; }
        public int? CalcReasonCode { get; set; }
    }

    public class SetupAdjustmentReportTreeModel : TreeNodeEntity
    {
        public SetupAdjustmentReportTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public Boolean PrintIndicator { get; set; }
        public string RunDate { get; set; }
        public int Period { get; set; }

        public string Child { get; set; }
        public string Parent { get; set; }
        public string RowDescription { get; set; }
        public string FlagDescription { get; set; }
        public int? DateType { get; set; }
        public string NodeData { get; set; }
        public int? No_column_name1 { get; set; }
        public string Level { get; set; }
        public string No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public string No_column_name4 { get; set; }

        public int GroupId { get; set; }
        public int? ContractId { get; set; }
        public int? DayId { get; set; }
        public int? NewFileFormat { get; set; }
    }

    public class SetupAdjustmentViewHvarEntity : SetupAdjustmentReportBase
    {
        public int? ProductId { get; set; }
        public string Name { get; set; }
    }

    public class SetupAdjustmentReportEntity : SetupAdjustmentReportBase
    {
        public string ItemCode { get; set; }
        public string RunDate { get; set; }
        public string AdjustmentType { get; set; }

        public string Photoplay { get; set; }
        public string Contract { get; set; }
        public string Stmt { get; set; }
        public string CompanyName { get; set; }
        public string StmtItem { get; set; }
        public string DetailItem { get; set; }
        public string CurrentIndicator { get; set; }
        public string PeriodFrom { get; set; }
        public string PeriodTo { get; set; }
        public string ProductTitle { get; set; }
        public string AdjustmentComment { get; set; }
        public string SgenNo { get; set; }
        public string R2mDescription { get; set; }
        public string ShortName { get; set; }
        public string SourceCode { get; set; }
        public string GlCode { get; set; }
        public decimal? No_column_name1 { get; set; }
        public string PermTemp { get; set; }
        public string Star { get; set; }
        public string AdjustmentOriginCode { get; set; }
        public string CommonCode { get; set; }
        public int SortOrder { get; set; }
        public int MainSortOrder { get; set; }
        public int RowSequenceNunber { get; set; }
        public string Obligation { get; set; }

        public string SelectionId { get; set; }
        public string No_column_name2 { get; set; }
        public string SystemCodeDesc1 { get; set; }
        public string SystemCodeDesc2 { get; set; }
        public string DataOriginCode { get; set; }
        public string DataOriginDesc { get; set; }
        public string DistChannelDesc { get; set; }
        public string GenCompName { get; set; }
        public string Total { get; set; }
    }

    #region Reports
    public class SetupAdjustmentINTReportEntity : BaseEntity
    {
        public string HdrPhotoplay { get; set; }
        public string Hdrparticipant { get; set; }
        public string Hdrobligationid { get; set; }
        public decimal? Hdrinterestat { get; set; }
        public int Hdrcalculation { get; set; }
        public string Indexperiodenddt { get; set; }
        public decimal? Idxrate { get; set; }
        public decimal? Adjrate { get; set; }
        public int Nbrofdays { get; set; }
        public string Periodtype { get; set; }
        public decimal? Factoramt { get; set; }
        public decimal? Participationsamt { get; set; }
        public decimal? Directcostamt { get; set; }
        public decimal? Termdealamt { get; set; }
        public decimal? Directcostsupvamt { get; set; }
        public decimal? Totalprodcostamt { get; set; }
        public decimal? Periodinterestamt { get; set; }
        public decimal? Cumminterestamt { get; set; }
        public decimal? Producershareamt { get; set; }
        public decimal? Producershareadjamt { get; set; }
        public decimal? Cummproducershareamt { get; set; }
        public decimal? Interestrecoupedamt { get; set; }
        public decimal? Cumminterestrecoupedamt { get; set; }
        public decimal? Cumminterestunrecoupedamt { get; set; }
        public decimal? Cummprincipalrecoupedamt { get; set; }
        public decimal? Cummprincipalunrecoupedamt { get; set; }
        public string Companyname { get; set; }
        public int Hrdind { get; set; }
        public int Participantind { get; set; }
        public decimal? Directcostsupvfee { get; set; }
        public string NoColumnName1 { get; set; }
        public int Rownbr { get; set; }
        public decimal? Termdealsupvfee { get; set; }
        public decimal? Termdealsupvamt { get; set; }
        public decimal? FtgTermDealNoIntamt { get; set; }
        public decimal? FtgOverBudgetPenaltyNoIntamt { get; set; }
        public decimal? Dircostadmrate { get; set; }
        public decimal? Grosspartadmrate { get; set; }
        public decimal? Termdealadmrate { get; set; }
        public decimal? Interestcreditamt { get; set; }
        public decimal? FtgAdminNoIntamt { get; set; }
        public string Prodcostfromstmt { get; set; }
        public string Reportformatcddesc { get; set; }
        public decimal? Ftgpostbreakcopamt { get; set; }
    }

    public class SetupAdjustmentSTMTReportEntity : BaseEntity
    {
        public int RowNbr { get; set; }
        public string NoColumnName1 { get; set; }
        public int Columnnbr { get; set; }
        public string Columnlabel { get; set; }
        public int Stmtind { get; set; }
        public string Stmtitemcd { get; set; }
        public string Commoncd { get; set; }
        public int Cellformat { get; set; }
        public int Rowformat { get; set; }
        public int ColumnFormat { get; set; }
        public int Rowwrap { get; set; }
        public int Columnwrap { get; set; }
        public string MaskCd { get; set; }
        public int Stmtsectioncd { get; set; }
        public string ITD { get; set; }
        public string Currentperiodamt { get; set; }
        public int Sectioncd { get; set; }
        public int Printind { get; set; }
        public string Columntype { get; set; }
        public int? Priorperiodamt { get; set; }
        public string NoColumnName2 { get; set; }
        public int? Cashbreakevenamt { get; set; }
        public string ObligNbr { get; set; }
        public string Companynm { get; set; }
        public string Contractgroupdesc { get; set; }
        public string Contracttype { get; set; }
        public int? Divisioncd { get; set; }
        public int? Behalfcd { get; set; }
        public int? Crcycd { get; set; }
        public int? Corporateind { get; set; }
        public string Participantdesc { get; set; }
        public string FlagDescription { get; set; }
        public int Contractid { get; set; }
        public int Groupid { get; set; }
        public int Stmtid { get; set; }
        public string Stmttypecd { get; set; }
        public string Initreleasedt { get; set; }
        public string Currdesc { get; set; }
        public string Divdesc { get; set; }
        public string Behalsdesc { get; set; }
        public string Stmttype { get; set; }
        public string Propertytitleoverride { get; set; }
        public string Periodfrom { get; set; }
        public string Periodto { get; set; }
        public string Stmtdesc { get; set; }
        public string NoColumnName3 { get; set; }
    }

    public class SetupAdjustmentS1AS1BS1PReportEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public string Producttitle { get; set; }
        public string Bdayid { get; set; }
        public string Edayid { get; set; }
        public bool Currentperiodind { get; set; }
        public bool Workind { get; set; }
        public bool Bysourceind { get; set; }
        public string Selectionidstr { get; set; }
        public int? Filterid { get; set; }
        public int? Inclchildprodind { get; set; }
        public string Updnbr { get; set; }
        public string Desc1 { get; set; }
        public int? Col2 { get; set; }
        public int? Col3 { get; set; }
        public int Col3id { get; set; }
        public int? Salescategorycd { get; set; }
        public string Commoncd { get; set; }
    }

    public class SetupAdjustmentDReportEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public string NoColumnName1 { get; set; }
        public string Producttitle { get; set; }
    }

    public class SetupAdjustmentDITReportEntity : BaseEntity
    {
        public string HdrPhotoplay { get; set; }
        public string Hdrparticipant { get; set; }
        public string Hdrobligationid { get; set; }
        public string Hdrinterestat { get; set; }
        public string Hdrcalculation { get; set; }
        public int Dayid { get; set; }
        public string Periodenddt { get; set; }
        public decimal? Periodindexrate { get; set; }
        public decimal? Periodadjrate { get; set; }
        public decimal? Nbrofdays { get; set; }
        public string Partialfull { get; set; }
        public decimal? Factor { get; set; }
        public decimal? Advanceamt { get; set; }
        public decimal? Advanceadjamt { get; set; }
        public decimal? Totalprincipalamt { get; set; }
        public decimal? Periodinterestamt { get; set; }
        public decimal? Cumminterestamt { get; set; }
        public decimal? Participantshramt { get; set; }
        public decimal? Participantshradjamt { get; set; }
        public decimal? Adjustedparticipantshramt { get; set; }
        public decimal? Cummparticipantshramt { get; set; }
        public decimal? Cummparticipantshradjamt { get; set; }
        public decimal? Cummadjustedparticipantshramt { get; set; }
        public decimal? Interestrecoupedamt { get; set; }
        public decimal? Cumminterestrecoupedamt { get; set; }
        public decimal? Cumminterestunrecoupedamt { get; set; }
        public decimal? Principalrecoupedamt { get; set; }
        public decimal? Cummprincipalrecoupedamt { get; set; }
        public decimal? Cummprincipalunrecoupedamt { get; set; }
        public string Companyname { get; set; }
        public int Rownbr { get; set; }
    }

    public class SetupAdjustmentRESReportEntity : BaseEntity
    {
        public string Photoplay { get; set; }
        public string Column1 { get; set; }
        public string Contract { get; set; }
        public string Statement { get; set; }
        public string Paidaccrued { get; set; }
        public int Guildstkroleid { get; set; }
        public string Talentname { get; set; }
        public decimal? Column2 { get; set; }
        public decimal? Column3 { get; set; }
        public decimal? Column4 { get; set; }
        public string Companyname { get; set; }
        public int? Showind { get; set; }
        public int Sort { get; set; }
    }

    public class SetupAdjustmentSchAReportEntity : BaseEntity
    {
        public string Photoplay { get; set; }
        public string Participant { get; set; }
        public string Fullstmtnbr { get; set; }
        public string Column1 { get; set; }
    }

    public class SetupAdjustmentSchBReportEntity : BaseEntity
    {
        public string Photoplay { get; set; }
        public string Participant { get; set; }
        public string Obligation { get; set; }
        public string Participantname { get; set; }
        public string Advancebonus { get; set; }
        public string Advancetype { get; set; }
        public string Description { get; set; }
        public decimal? Amount { get; set; }
        public string Datepaid { get; set; }
        public decimal? Amountearned { get; set; }
        public string RunDateTime { get; set; }
        public string Companyname { get; set; }
    }

    public class SetupAdjustmentHVReportEntity : BaseEntity
    {
        public int PeriodId { get; set; }
        public int Selectionid { get; set; }
        public string NoColumnName1 { get; set; }
        public string NoColumnName2 { get; set; }
        public string NoColumnName3 { get; set; }
        public string NoColumnName4 { get; set; }
        public string NoColumnName5 { get; set; }
        public string NoColumnName6 { get; set; }
        public string NoColumnName7 { get; set; }
        public string NoColumnName8 { get; set; }
        public string NoColumnName9 { get; set; }
        public string NoColumnName10 { get; set; }
        public string NoColumnName11 { get; set; }
        public string NoColumnName12 { get; set; }
    }

    public class SetupAdjustmentGRSReportEntity : BaseEntity
    {
        public string Photoplay { get; set; }
        public string Participant { get; set; }
        public string Obligation { get; set; }
        public string Participantname { get; set; }
        public string Statement { get; set; }
        public string Prepostind { get; set; }
        public decimal? Column1 { get; set; }
        public decimal? Column2 { get; set; }
        public decimal? Column3 { get; set; }
        public decimal? Column4 { get; set; }
        public decimal? Column5 { get; set; }
        public decimal? Column6 { get; set; }
        public decimal? Column7 { get; set; }
        public decimal? Reportable { get; set; }
        public string Companyname { get; set; }
        public string Rundatetime { get; set; }
        public string Fullstmtnbr { get; set; }
    }

    public class SetupAdjustmentHVActReportEntity : BaseEntity
    {
        public string ProductTitle { get; set; }
        public string Market { get; set; }
        public string Selection { get; set; }
        public string Territory { get; set; }
        public string Item { get; set; }
        public decimal? Currmtdamt { get; set; }
        public decimal? Priormtdamt { get; set; }
        public decimal? Curritdamt { get; set; }
        public decimal? Prioritdamt { get; set; }
        public decimal? Adjustamt { get; set; }

    }
    #endregion

    #region Cover Letter
    public class AdjustmentReportCoverLetterGridModel : SetupAdjustmentReportBase
    {
        public string ContractName { get; set; }
        public string PayeeName { get; set; }
        public string TemplateName { get; set; }
        public int? LetterId { get; set; }
        public int PayeeId { get; set; }
        public int TemplateId { get; set; }
        public string PayeeType { get; set; }
        public string Comment { get; set; }
        public string DeliveryNumber { get; set; }
        public string LetterDate { get; set; }
        public string MergeField { get; set; }
        public string MergeValue { get; set; }
    }

    public class AdjustmentReportListClauseGridModel : SetupAdjustmentReportBase
    {
        public string ClauseText { get; set; }
        public int? SeqNbr { get; set; }
        public int? LetterId { get; set; }
        public bool BoldIndicator { get; set; }
        public int? ClauseId { get; set; }
        public string ClauseName { get; set; }
    }

    public class AdjustmentReportCoverLetterEntity : AdjustmentReportListClauseGridModel
    {
        public int LetterType { get; set; }
        public int? LogoCode { get; set; }
        public int SalutationCode { get; set; }
        public int ClosingCode { get; set; }
        public int? DeliveryMethodCode { get; set; }
        public string DeliveryNumber { get; set; }
        public string DeliveryDate { get; set; }
        public string DeliveryComment { get; set; }
        public string SystemUserId { get; set; }
        public string LetterDate { get; set; }
        public int? PayeeId { get; set; }
        public string CalledFrom { get; set; }
        public int? TransmittalType { get; set; }
        public string TransmittalNumber { get; set; }
        public int CreateNewIndicator { get; set; }
        public string ValueString { get; set; }
        public string ToPayee { get; set; }
        public string ToContract { get; set; }
        public string StringSequence { get; set; }
        public int? TemplateId { get; set; }
        public string MergeField { get; set; }
        public string MergeValue { get; set; }
    }
    #endregion
}