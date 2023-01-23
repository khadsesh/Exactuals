using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class CodesSystemCodeEntity : BaseEntity
    {
        public string CodeTypeCode { get; set; }
        public int SystemCode { get; set; }        
        public string CommonCode { get; set; }
        public Nullable<int> CodeLength { get; set; }
        public string SystemCodeDescription { get; set; }
        public string EffectiveDate { get; set; }
        public string ExpireDate { get; set; }
        public Nullable<int> Sort1 { get; set; }
        public Nullable<int> Sort2 { get; set; }
        public string ExpireComment { get; set; }
        public bool Active { get; set; }
        public int ActionIndicator { get; set; }
    }
}
