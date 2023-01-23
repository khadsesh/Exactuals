using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class SetupProductTalentModelEntity : BaseEntity
    {
        public string ActionType { get; set; }
        public string Mode { get; set; }
        public int? ProductId { get; set; }
        public string SetupCompleteDate { get; set; }
        public int? ContractVersionId { get; set; }
        public int? TalentMadeForMarketId { get; set; }
        public string ProductType { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public int? NewTalentId { get; set; }
        public string EmployeeId { get; set; }
        public int? RowCount { get; set; }
        public List<SetupProductTalentEntity> SetupProductTalentList { get; set; }
        public SetupProductTalentPayeeDetailEntity SetupProductTalentPayeeDetail { get; set; }
        public List<SetupProductTaletFieldDisplayEntity> SetupProductTalentFieldDisplay { get; set; }
        public List<SetupProductTalentContractListEntity> SetupProductTalentContractList { get; set; }
    }

    public class SetupProductTalentEntity : SetupTalentDetailEntity
    {
        public List<AutoCompleteItem> OverrideContractVersionList { get; set; }
        public List<AutoCompleteItem> JobCategoryList { get; set; }
        public string SelectedOverrideContractVersionData { get; set; }
        public string SelectedJobCategoryData { get; set; }
        public string SelectedGuildData { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public int? GuildSort { get; set; }
        public int? ProductTalentListId { get; set; }
        public string Error { get; set; }
        public int? ProductId { get; set; }
        public bool PayPensionCheckbox { get; set; }
        public bool ParticipantCheckbox { get; set; }
        public int? Priority { get; set; }
        public SetupProductTaletFieldDisplayEntity FieldDisplay { get; set; }
    }

    public class SetupProductTalentPayeeDetailEntity : BaseEntity
    {
        public string PayeeType { get; set; }
        public string LegacyId { get; set; }
        public int? PayeeStakeholderId { get; set; }
        public int? PayeeStakeholderRoleId { get; set; }
        public string PayeeSSNTaxId { get; set; }
        public string PayeeName { get; set; }
        public string PayeeTypeDescription { get; set; }
        public int MajorSort { get; set; }
        public string CompleteString { get; set; }
        public int? TalentStakeholderId { get; set; }
        public int? TalentStakeholderRoleId { get; set; }
        public string TalentSSNTaxId { get; set; }
        public string TalentName { get; set; }
    }

    public class SetupProductTaletFieldDisplayEntity : SetupTalentDetailFieldDisplayEntity
    {
        public int? ContractVersionId { get; set; }
    }

    public class SetupProductTalentContractListEntity : BaseEntity
    {
        public int ContractVersionId { get; set; }
        public string ContractDescription { get; set; }
        public int? Seqence { get; set; }
        public string VersionName { get; set; }
        public int SelectedIndicator { get; set; }
        public int? GuildStakeholderRoleId { get; set; }
        public string GuildName { get; set; }
        public string SetupCompleteDate { get; set; }
    }
}