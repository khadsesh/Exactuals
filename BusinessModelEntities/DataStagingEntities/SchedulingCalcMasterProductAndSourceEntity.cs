using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingCalcMasterProductAndSourceEntity : BaseEntity
    {
        public string Source { get; set; }
        public string SourceCode { get; set; }
        public int NoSource { get; set; }
        public string WindowName { get; set; }        
        public string ContractGroupDesc { get; set; }
        public Nullable<int> PriorPeriod { get; set; }
        public string PPeriod { get; set; }        
        public string GroupId { get; set; }
        public string Group { get; set; }
        public string Group1 { get; set; }
        public string Group2 { get; set; }
        public string Group3 { get; set; }
        public string Group4 { get; set; }
        public string Deliminator { get; set; }
        public int SelAll { get; set; }
    }
}