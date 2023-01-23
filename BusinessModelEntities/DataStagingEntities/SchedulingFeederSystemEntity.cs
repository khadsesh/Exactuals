using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingFeederSystemEntity : BaseEntity
    {
        public string FeederSystemCode { get; set; }
        public string FeederSystemDescription { get; set; }
        public string CalenderSourceCode { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpireDate { get; set; }
    }
}