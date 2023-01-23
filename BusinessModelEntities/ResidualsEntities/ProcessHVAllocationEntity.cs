using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    public class ProcessHVAllocationEntity : BaseEntity
    {
        public int SourceProductId { get; set; }
        public string ProductTitle { get; set; }
        public string Level { get; set; }
        public string SourceSelectionId { get; set; }
        public string AllocationDetail { get; set; }
        public List<ProcessHVAllocationDetailEntity> ProcessHVAllocationDetail { get; set; }
    }

    public class ProcessHVAllocationDetailEntity : BaseEntity
    {
        public int? SourceProductId { get; set; }
        public string ProductTitle { get; set; }
        public int? SourceSelectionId { get; set; }
        public int? EpisodeProductId { get; set; }
        public string EpisodeTitle { get; set; }
        public decimal? AllocationPercent { get; set; }
    }
}