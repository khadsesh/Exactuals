using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.DataStagingEntities
{
    public class DataStagingAdjustmentsEntity : BaseEntity
    {
        public string UserFileName { get; set; }
        public string UploadFileName { get; set; }        
        public string UploadDateTime { get; set; }
        public string UploadStatus { get; set; }
        public string SourceIndex { get; set; }
        public string FileContent { get; set; }
    }
}
