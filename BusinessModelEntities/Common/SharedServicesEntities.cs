using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.Common
{
    public class DateValidationEntity : BaseEntity
    {
        public int? IsValidDate { get; set; }
    }

    public class ContractGroupHeaderEntity : BaseEntity
    {
        public int ContractId { get; set; }
        public char CGFlag { get; set; }
        public string ParJobCategoryDesc { get; set; }
        public int ParDeptCode { get; set; }
        public string ContractType { get; set; }
        public string ParticipantName { get; set; }
        public string ObligationNumber { get; set; }
        public string ContractNumber { get; set; }
        public int? NumberOfBreakevens { get; set; }
        public int ParStakeRoleId { get; set; }
        public string EffectiveDate { get; set; }
        public string ExhibitType { get; set; }
        public string ContractGroupDescription { get; set; }
        public string StmtDescription { get; set; }
        public string ConversionPeriodEnding { get; set; }
        public object ParisConversionDate { get; set; }
        public string PropertyTitleOverride { get; set; }
        public string ExhibitStmtDescription { get; set; }
        public string ObligationExistIndicator { get; set; }
        public string MultiProductIndicator { get; set; }
        public bool OTSIndicator { get; set; }
        public string ParGroupTypeDescr { get; set; }
        public bool? ToTransmitIndicator { get; set; }
    }

    public class PayeeEmailEntity : BaseEntity
    {
        public int DefaultIndicator { get; set; }
        public int StkRoleId { get; set; }
        public int StkRoleCode { get; set; }
        public int EmailId { get; set; }
        public string EmailAddress { get; set; }
        public string EmailType { get; set; }
    }

    public class UserDetailEntity : BaseEntity
    {
        public string DepartmentDesc { get; set; }
        public string JobTitle { get; set; }
        public string UserId { get; set; }
        public string UserName { get; set; }
        public string Lastname { get; set; }
        public string Firesname { get; set; }
        public string Middlename { get; set; }
    }

    public class ParticipantPDFEntity : BaseEntity
    {
        public int? ESDDeliveryRequestId { get; set; }
        public string PayeeId { get; set; }
        public string PayeeName { get; set; }
        public string FinalPackageFileName { get; set; }
        public int? GroupId { get; set; }
        public int? DayId { get; set; }
    }

    public class BatchErrorLogEntity : BaseEntity
    {
        public int BatchId { get; set; }
        public int GroupId { get; set; }
        public int DayId { get; set; }
        public string Comments { get; set; }
        public string ContractId { get; set; }
        public int StmtId { get; set; }
        public string ErrorCode { get; set; }
    }

    public class ProductInfoEntity : BaseEntity
    {
        public string PictureNumber { get; set; }
        public string ProductId { get; set; }
        public string ProductTitle { get; set; }
    }
    public class CheckScreenAccessEntity : BaseEntity
    {
        public string CurrentUser { get; set; }
        public string WinTagId { get; set; }
        public char Status { get; set; }
    }

    public class ProductLowestLevelEntity : BaseEntity
    {
        public string LowestLevelIndicator { get; set; }
        public int? ProductId { get; set; }
    }
}