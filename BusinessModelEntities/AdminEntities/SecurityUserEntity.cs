using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class SecurityUserEntity : BaseEntity
    {

        private string _firstName;
        private string _lastName;

        public string UserName { get; set; }
        public string UserId { get; set; }
        public string Active { get; set; }
        public string Department { get; set; }
        public string CommonCode { get; set; }
        public int? ApplicationId { get; set; }
        public int? RoleId { get; set; }
        public int? UnAssignedIndex { get; set; }        
        public string MiddleName { get; set; }
        public int? DepartmentId { get; set; }
        public string TermDate { get; set; }
        public string PhonNo { get; set; }
        public string emailId { get; set; }
        public bool SessionId { get; set; }
        public decimal? UserBill { get; set; }
        public decimal? MinDailyHours { get; set; }
        public int? JobTitleCode { get; set; }
        public decimal ApprovalLimitAmount { get; set; }
        public string BackupUser { get; set; }
        public string BackupUserName { get; set; }
        public string SupervisorUserId { get; set; }
        public string SupervisorUserName { get; set; }
        public int? SkillLevelCode { get; set; }
        public string SSOId { get; set; }
        public bool? AuthorizedSigneeIndex { get; set; }
        public string LetterTitle1 { get; set; }
        public string LetterTitle2 { get; set; }
        public string SignatureFileName { get; set; }
        public bool? DefaultSigneeIndex { get; set; }
        public string FirstName { get => _firstName; set { _firstName = value; UserName = _firstName + ", " + _lastName; } }
        public string LastName { get => _lastName; set { _lastName = value; UserName = _firstName + ", " + _lastName; } }
        public string Status { get; set; }
        public string SystemUserId { get; set; }

        public string AssignId { get; set; }
        public string UnAssignId { get; set; }
        public string FullName { get; set; }
        public string ToSystemUserId { get; set; }
        public string FromSystemUserId { get; set; }
        public string CurrentPeriodInd { get; set; }

        public string DomainName { get; set; }
        public int? DomainId { get; set; }
    }
}
