using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesLabelEntity : BaseEntity
    {
        public string FormatCode { get; set; }
        public string FormatDescription { get; set; }
        public string LabelCode { get; set; }
        public string LabelDescription { get; set; }
        public string ParisCode { get; set; }
        public string ParisDescription { get; set; }
        public string XrefLabelCode { get; set; }
    }
}