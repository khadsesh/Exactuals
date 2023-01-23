using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessPayTVEntity : BaseEntity
    {
        public int ExhibitionPayTVId { get; set; }
        public string ProductTitle { get; set; }
        public string TelecastDate { get; set; }
        public string ExhibitionDate { get; set; }
        public string WGADueDate { get; set; }
        public bool WGACompleteIndicator { get; set; }
        public string WGAComplete { get; set; }
        public string DGADueDate { get; set; }
        public bool DGACompleteIndicator { get; set; }
        public string DGAComplete { get; set; }
        public string DisplayOption { get; set; }
    }

    public class ProcessPayTVSubscriberEntity : BaseEntity
    {
        public object FormatDynamicData { get; set; }
        public string SubscriberDetail { get; set; }
        public int DayId { get; set; }
        public string Mode { get; set; }
        public string UserId { get; set; }
        public List<ProcessPayTVSubscriberDetailEntity> ProcessPayTVSubscriberDetail { get; set; }
    }

    public class ProcessPayTVSubscriberDetailEntity : BaseEntity
    {
        public string ServiceType { get; set; }
        public string ServiceTypeCode { get; set; }
        public decimal? SubscriberCount { get; set; }
        public string SubscriberCountId { get; set; }
    }
}
