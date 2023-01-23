using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class SecurityApplicationEntity: BaseEntity
    {
        public int ApplicationId { get; set; }
        public string ApplicationDesc { get; set; }
        public Nullable<int> PresentationOrder { get; set; }
    }
}
