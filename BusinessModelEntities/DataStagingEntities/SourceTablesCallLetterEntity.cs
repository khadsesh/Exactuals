using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SourceTablesCallLetterEntity : BaseEntity
    {
        public int? CallLetterId { get; set; }
        public string CallLetterCode { get; set; }
        public string CallLetterDescription { get; set; }        
        public string EffectiveDate { get; set; }
        public string ExpireDate { get; set; }
        public string R2MCode { get; set; }
    }
}