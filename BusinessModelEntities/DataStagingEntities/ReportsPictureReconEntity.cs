using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class ReportsPictureReconEntity : BaseEntity
    {
        public ReportsPictureReconEntity()
        {
            reportsPictureReconRetrieveEntity = new List<ReportsPictureReconRetrieveEntity>();
        }

        public List<ReportsPictureReconRetrieveEntity> reportsPictureReconRetrieveEntity { get; set; }
      
        public char Mode { get; set; }
        public int ProductId { get; set; }
        public int DayId { get; set; }
        public string MpmNumber { get; set; }
    }

    public class ReportsPictureReconRetrieveEntity : BaseEntity
    {
        public string DayDate { get; set; }
        public int PeriodId { get; set; }
        public string PeriodEnd { get; set; }
        public string ProductTitle { get; set; }
    }
}