using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class DataStagingRequestStatusEntity : BaseEntity
    {
        public DataStagingRequestStatusEntity()
        {
            this.DataStagingRequestStatusErrorEntity = new DataStagingRequestStatusErrorEntity();
        }
        public int RequestId { get; set; }
        public string SourceCode{ get; set; }
        public string ProductTitle { get; set; }
        public string ActionTask { get; set; }
        public string ProcessMode { get; set; }
        public string CurrentStatus { get; set; }
        public string BeginDate{ get; set; }
        public string EndDate{ get; set; }        
        public int? StatusCode{ get; set; }
        public string RequestedBy { get; set; }
        public int? PeriodEndDayId { get; set; }
        public int? ActionTaskId { get; set; }
        public int? RequestedDayId { get; set; }
        public int? RequestStatusId { get; set; }
        public bool? ProcessModeId { get; set; }
        public DataStagingRequestStatusErrorEntity DataStagingRequestStatusErrorEntity { get; set; }
        public string ErrorDescriptionType { get; set; }
        public int? SourceCodeId { get; set; }
        public string FormatedPeriodEndDate { get; set; }
        public string FormatedRequestDate { get; set; }
    }

    public class DataStagingRequestStatusErrorEntity : BaseEntity
    {
        public DataStagingRequestStatusErrorEntity()
        {
            lstErrorDesc = new List<ErrorDesc>();
        }
        public List<ErrorDesc> lstErrorDesc;
        public string ErrorCode { get; set; }
        public string ErrorDescription { get; set; }
        public string ErrorHeader { get; set; }
    }

    public class ErrorDesc {
        public string ErrorCode { get; set; }
        public string ErrorDescription { get; set; }
    }
}