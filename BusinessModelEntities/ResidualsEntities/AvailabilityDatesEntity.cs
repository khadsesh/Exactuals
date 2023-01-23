using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class AvailabilityDatesEntity : BaseEntity
    {
        public string Mode { get; set; }
        public int? ProductId { get; set; }
        public string FilterR2MGroupCode { get; set; }
        public string FilterR2MCode { get; set; }
        public int? FilterPlatformCode { get; set; }
        public DateTime? FilterFromDate { get; set; }
        public List<AvailabilityDatesGridModel> AvailabilityDatesEntityList { get; set; }
    }

    public class AvailabilityDatesGridModel : BaseEntity
    {
        public int? ProductId { get; set; }
        public string MPMNumber { get; set; }
        public string FamilyTitle { get; set; }
        public string ProductTitle { get; set; }
        public string IssueTitle { get; set; }
        public string R2MGroupCode { get; set; }
        public string R2MCode { get; set; }
        public string R2MGroupDesc { get; set; }
        public int? PlatformId { get; set; }
        public string PlatformName { get; set; }
        public DateTime? FromDate { get; set; }
        public DateTime? ToDate { get; set; }
        public int? AvailabilityId { get; set; }
        public string Error { get; set; }
    }
}