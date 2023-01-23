using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class SetupStatusEntity : BaseEntity
    {
        public string Mode { get; set; }
        public int? ProductId { get; set; }
        public string SeasonDesc { get; set; }
        public string SeriesDesc { get; set; }
        public string EpisodeNumber { get; set; }
        public string ProductTitle { get; set; }
        public string MFMDesc { get; set; }
        public DateTime? PhotoBeginDate { get; set; }
        public string ProductType { get; set; }
        public string ShowType { get; set; }
        public bool? Obligation { get; set; }
        public string CoProductionIndicator { get; set; }
        public string Priority { get; set; }
        public string CoProductionWith { get; set; }
        public string Comments { get; set; }
        public bool? ConversionIndicator { get; set; }
        public bool? PromoLaunchIndicator { get; set; }
        public bool? LowActivityIndicator { get; set; }
        public bool? PreMktIndicator { get; set; }
        public bool? SAGIndicator { get; set; }
        public string AutoStat { get; set; }
        public string Type { get; set; }
        public string LowestLevelIndicator { get; set; }
        public int? ActiveEpisodes { get; set; }
        public string EpisodeDesc { get; set; }
        public int? CoProdStkRoleId { get; set; }
        public int? ObligationCode { get; set; }
        public bool? CompleteIndicator { get; set; }
        public int? PriorityCode { get; set; }
        public int? CoProductionCode { get; set; }
        public int? SeriesIndicator { get; set; }
        public string Direction { get; set; }
        public int? GuildStkRoleId { get; set; }
        public SetupStatusGuildDetailEntity SetupStatusGuildDetailEntity { get; set; }
    }
    public class SetupStatusGridModel : BaseEntity
    {
        public int GuildCtr { get; set; }
        public int GuildStkRoleId { get; set; }
        public string GuildName { get; set; }
        public string AutoStatus { get; set; }
        public string LastCalcDate { get; set; }
        public string CompleteDate { get; set; }
        public decimal ApplicableMinAmount { get; set; }
        public decimal PrimetimeBaseAmount { get; set; }
        public string AutoStat { get; set; }
        public string AutoStatus2 { get; set; }
        public string Episodes { get; set; }
        public int Level { get; set; }
    }

    public class SetupStatusGuildDetailEntity : BaseEntity
    {
        public string VersionName { get; set; }
        public string ExpirationDate { get; set; }
        public string EffectiveDate { get; set; }
        public bool Claim { get; set; }
        public bool PrePaid { get; set; }
        public bool WGARoyalty { get; set; }
        public int? GuildStkRoleId { get; set; }
        public bool? AllGuildIndicator { get; set; }
        public bool? AllEpisodeIndicator { get; set; }
        public List<SetupStatusGuildR2MEntity> SetupStatusGuildR2MEntityList { get; set; }
    }

    public class SetupStatusGuildR2MEntity : BaseEntity
    {
        public string R2MGroupCode { get; set; }
        public string FormulaCode { get; set; }
        public string LastRevenueCalculated { get; set; }
        public string LastRunCalculated { get; set; }
    }
}