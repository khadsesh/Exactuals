using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class PictureAnalysisResidualsEntity : BaseEntity
    {
        public int? GroupId { get; set; }
        public string PeriodEnding { get; set; }
        public int? GuildCode { get; set; }
        public int? AllProductIndicator { get; set; }
        public int? ProductId { get; set; }
        public string ProductTitle { get; set; }
        public string GuildStakeholderRoleId { get; set; }
        public string SName { get; set; }
        public int? VersionId { get; set; }
        public int? DayId { get; set; }
        public string NoColumnName1 { get; set; }
        public string ResidualsObligation { get; set; }
        public string ResidualsPension { get; set; }
        public string ResidualsStatus { get; set; }
        public string ParticipationObligation { get; set; }
        public string ParticipationPension { get; set; }
        public string Difference { get; set; }
        public int? ProductCount { get; set; }
        public string NoColumnName2 { get; set; }
        public string NoColumnName3 { get; set; }
        public string NoColumnName4 { get; set; }
        public string NoColumnName5 { get; set; }
        public string Difference2 { get; set; }
        public int SummarizeByProduct { get; set; }
    }
}
