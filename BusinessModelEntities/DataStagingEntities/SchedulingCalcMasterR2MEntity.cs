using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingCalcMasterR2MEntity : BaseEntity
    {
        public string Source { get; set; }
        public string R2MCode { get; set; }
        public string R2MDescription { get; set; }
        public char Deliminator { get; set; }
        public char SaveMode { get; set; }
        public bool? Checked { get; set; }
        public Nullable<int> SelectAll { get; set; }
    }
}