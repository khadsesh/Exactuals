using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class RulesTablesCalcFormulasGridModel : BaseEntity
    {
        public List<object> FormatDynamicData { get; set; }
    }

    public class RulesTablesCalcFormulasEntity : BaseEntity
    {
        public string Mode { get; set; }
        public string FormulaCode { get; set; }
        public string FormulaTypeCode { get; set; }
        public string FormulaDescription { get; set; }
        public bool? UsageBasedIndicator { get; set; }
        public bool? RevenueBasedIndicator { get; set; }
        public bool? AggregateMarketIndicator { get; set; }
        public string CalcType { get; set; }
        public List<RulesTablesCalcFormulasGuildEntity> RulesTablesCalcFormulasGuildListEntity { get; set; }
        public List<RulesTablesCalcFormulasMarketEntity> RulesTablesCalcFormulasMarketListEntity { get; set; }
        public string GuildString { get; set; }
        public string MatrixString { get; set; }
    }

    public class RulesTablesCalcFormulasGuildEntity :BaseEntity
    {
        public int CheckGuild { get; set; }
        public int? StakeholderRoleId { get; set; }
        public string CorporateName { get; set; }
        public int Sequence { get; set; }
    }

    public class RulesTablesCalcFormulasMarketEntity : BaseEntity
    {
        public int CheckMatrix { get; set; }
        public int MarketMatrixId { get; set; }
        public string Matrix { get; set; }
        public string FormulaCode { get; set; }
    }

    #region Time Slot Conversion
    public class RulesTablesTimeSlotConversionEntity : BaseEntity
    {
        public int ProductLengthCode { get; set; }
        public string SystemCodeDescription { get; set; }
        public int RunTime { get; set; }
    }
    #endregion

    #region Allocation Base List
    public class RulesTablesAllocationBaseListEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public List<RulesTablesAllocationBaseEntity> RulesTablesAllocationBaseEntityList { get; set; }
    }

    public class RulesTablesAllocationBaseEntity : BaseEntity
    {
        public int? ProductId { get; set; }
        public string R2MCode { get; set; }
        public int? AllocationBaseCode { get; set; }
        public string R2MDesc { get; set; }
        public string AllocatedBase { get; set; }
        public string OverrideIndicator { get; set; }
    }
    #endregion

    #region SAP Market Format Mapping List
    public class RulesTablesSAPMktFmtMappingListEntity : BaseEntity
    {
        public List<RulesTablesSAPMktFmtMappingEntity> RulesTablesSAPMktFmtMappingEntityList { get; set; }
    }

    public class RulesTablesSAPMktFmtMappingEntity : BaseEntity
    {
        public int? XrefId { get; set; }
        public string MarketGroupCode { get; set; }
        public string FormatCode { get; set; }
        public string MarketCode { get; set; }
        public bool DeleteIndicator { get; set; }
    }
    #endregion

    #region SAP GL Account Mapping List
    public class RulesTablesSAPGLAccMappingListEntity : BaseEntity
    {
        public List<RulesTablesSAPGLAccMappingEntity> RulesTablesSAPGLAccMappingEntityList { get; set; }
    }

    public class RulesTablesSAPGLAccMappingEntity : BaseEntity
    {
        public int? XrefId { get; set; }
        public string Account { get; set; }
        public string InternalOrder { get; set; }
        public int? GuildStakeRoleId { get; set; }
        public bool DeleteIndicator { get; set; }
    }
    #endregion

    #region Rules Tables Platform Maintenance
    public class RulesTablesPlatformMaintenanceEntity : BaseEntity
    {
        public string Mode { get; set; }       
        public List<RulesTablesPlatformMaintenanceGridModel> RulesTablesPlatformMaintenanceList { get; set; }
    }

    public class RulesTablesPlatformMaintenanceGridModel : BaseEntity
    {
        public int? PlatformId { get; set; }
        public string PlatformName { get; set; }
        public string Error { get; set; }
        public bool DeleteIndicator { get; set; }
    }
    #endregion

    #region Rules Tables Platform Subscriber Maintenance
    public class RulesTablesPlatformSubscriberMaintenanceEntity : BaseEntity
    {
        public string Mode { get; set; }        
        public List<RulesTablesPlatformSubscriberMaintenanceGridModel> RulesTablesPlatformSubscriberMaintenanceList { get; set; }
    }

    public class RulesTablesPlatformSubscriberMaintenanceGridModel : BaseEntity
    {
        public int? PlatformsubscribercountId { get; set; }
        public int? PlatformId { get; set; }
        public string PlatformName { get; set; }
        public string R2MGroupCode { get; set; }
        public string R2MGroupDescription { get; set; }
        public string EffectiveDate { get; set; }
        public System.Int64 ? SubscriberCount { get; set; }
        public string Error { get; set; }
        public bool DeleteIndicator { get; set; }
    }
    #endregion
}