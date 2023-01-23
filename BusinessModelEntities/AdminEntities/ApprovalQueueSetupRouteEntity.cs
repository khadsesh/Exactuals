using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class ApprovalQueueSetupRouteEntity : BaseEntity
    {
        public Nullable<int> RouteId { get; set; }
        public string RouteDescription { get; set; }
        public string DepartmentDescription { get; set; }
        public string RouteType { get; set; }
        public string SkillDescription { get; set; }
        public string ReviewBy { get; set; }
        public int MajorSort { get; set; }
        public Nullable<int> ResponsibleDepartmentCode { get; set; }
        public Nullable<int> RouteTypeCode { get; set; }
        public Nullable<int> SkillLevelCode { get; set; }
        public Nullable<int> ReviewByCode { get; set; }
    }

}

