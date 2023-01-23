using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class AuditMappingEntity : BaseEntity
    {
        public string Query { get; set; }
        public string TabName { get; set; }
        public string AllowAccess { get; set; }
        public string UserId { get; set; }
        public int AppRoleId { get; set; }
        public string MappingFileName { get; set; }
        public string MappingFileContent { get; set; }
        public List<AuditMappingFiscalCalendarEntity> AuditMappingFiscalCalendarEntity { get; set; }
        public List<AuditMappingSAPParisFilterEntity> AuditMappingSapParisFilterEntity { get; set; }
        public List<AuditMappingExcludedCompanyEntity> AuditMappingExcludedCompanyEntity { get; set; }
        public List<AuditMappingExcludedChargeEntity> AuditMappingExcludedChargeEntity { get; set; }
        public List<AuditMappingSectionR2mEntity> AuditMappingSectionR2mEntity { get; set; }
        public List<AuditMappingSectionItemsEntity> AuditMappingSectionItemsEntity { get; set; }
        public List<AuditMappingFiscalToParisR2mEntity> AuditMappingFiscalToParisR2mEntity { get; set; }
        public List<AuditMappingGlHistoryEntity> AuditMappingGlHistoryEntity { get; set; }
        public List<AuditMappingParisDayIdToFiscalEntity> AuditMappingParisDayIdToFiscalEntity { get; set; }
        public List<AuditMappingSectionStmtItemsEntity> AuditMappingSectionStmtItemsEntity { get; set; }
        public List<AuditMappingR2mCodesEntity> AuditMappingR2mCodesEntity { get; set; }
        public List<AuditMappingR2mGroupsEntity> AuditMappingR2mGroupsEntity { get; set; }
        public List<AuditMappingSectionR2mCharmEntity> AuditMappingSectionR2mCharmEntity { get; set; }
        public List<AuditMappingGLItemHierarchyEntity> AuditMappingGLItemHierarchyEntity { get; set; }
    }

    public class AuditMappingFiscalCalendarEntity : BaseEntity
    {
        public int? ParisDayId { get; set; }
        public int? PpcFiscalPeriod { get; set; }
        public DateTime CalendarDate { get; set; }
    }

    public class AuditMappingSAPParisFilterEntity : BaseEntity
    {
        public string SapAccount { get; set; }
        public int? AddedFp { get; set; }
        public int? RemovedFp { get; set; }
    }

    public class AuditMappingExcludedCompanyEntity : BaseEntity
    {
        public string CompanyCode { get; set; }
        public int? AddedFp { get; set; }
        public int? RemovedFp { get; set; }
        public string MNotes { get; set; }
    }

    public class AuditMappingExcludedChargeEntity : BaseEntity
    {
        public string ChargeEntity { get; set; }
        public DateTime? AddedDate { get; set; }
        public DateTime? RemovedDate { get; set; }

    }

    public class AuditMappingSectionR2mEntity : BaseEntity
    {
        public int? SectionId { get; set; }
        public string SectionCode { get; set; }
        public string R2mCode { get; set; }
    }

    public class AuditMappingSectionItemsEntity : BaseEntity
    {
        public int? SectionId { get; set; }
        public string SectionCode { get; set; }
        public string ItemCode { get; set; }
    }

    public class AuditMappingFiscalToParisR2mEntity : BaseEntity
    {
        public string R2mCode { get; set; }
        public string R2mDescription { get; set; }
        public string FiscalMediaDescription { get; set; }
        public string FiscalMediaId { get; set; }
    }

    public class AuditMappingGlHistoryEntity : BaseEntity
    {
        public string GlSourceCode { get; set; }
        public string GlCode { get; set; }
        public DateTime EffectiveDate { get; set; }
        public DateTime? ExpirationDate { get; set; }
        public string GlDescription { get; set; }
        public string R2mCode { get; set; }
        public int ReverseSignIndicator { get; set; }
        public int ExcludeItemMappingIndicator { get; set; }
        public string TerritoryCode { get; set; }
        public int ExcludeLoadIndicator { get; set; }
        public int? R2mCodeOverrideIndicator { get; set; }
        public int? TerritoryCodeOverrideIndicator { get; set; }
    }

    public class AuditMappingParisDayIdToFiscalEntity : BaseEntity
    {
        public int? YearMonth { get; set; }
        public int? ParisDayId { get; set; }
    }

    public class spPropertyDataTypePair
    {
        public string spProperty { get; set; }
        public string dataType { get; set; }
        public string spValue { get; set; }
    }

    public class AuditMappingSectionStmtItemsEntity : BaseEntity
    {
        public int? SectionId { get; set; }
        public string SectionCode { get; set; }
        public string StmtItemCode { get; set; }
    }

    public class AuditMappingR2mCodesEntity : BaseEntity
    {
        public string R2mCode { get; set; }
        public string R2mDescription { get; set; }
        public bool? DefaultR2mCode { get; set; }
    }

    public class AuditMappingR2mGroupsEntity : BaseEntity
    {
        public string R2mGroupCode { get; set; }
        public string R2mCode { get; set; }
        public DateTime EffectiveDate { get; set; }
        public DateTime? ExpirationDate { get; set; }
    }

    public class AuditMappingSectionR2mCharmEntity : BaseEntity
    {
        public int? SectionId { get; set; }
        public string SectionCode { get; set; }
        public string R2mCode { get; set; }
    }

    public class AuditMappingGLItemHierarchyEntity : BaseEntity
    {
        public string OverarchingParentItemCode { get; set; }
        public string ParentItemCode { get; set; }
        public string ChildItemCode { get; set; }
        public string ParentLevelNumber { get; set; }
        public string ItemLevel { get; set; }
        public string CategoryID { get; set; }
        public string ItemPath { get; set; }
        public string LowestItem { get; set; }
        public string HighestItem { get; set; }
        public string MappedGLCodes { get; set; }
        public string MappedSAPGLCodes { get; set; }
    }
}