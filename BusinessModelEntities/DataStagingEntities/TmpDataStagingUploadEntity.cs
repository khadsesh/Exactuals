using BusinessModelEntities.BaseEntities;


namespace BusinessModelEntities.DataStagingEntities
{
    public class TmpDataStagingUploadEntity: BaseEntity
    {
        public string UserFileName { get; set; }
        public string UploadFileName { get; set; }       
        public string UploadDateTime { get; set; }
        public string UploadStatus { get; set; }
        public int? UploadFileId { get; set; }
        public string SourceIndicator { get; set; }
        public string DataFileName { get; set; }
        public string ControlFileName { get; set; }
        public string ControlFileContent { get; set; }
        public string DataFileContent { get; set; }
    }
}
