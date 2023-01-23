using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ResidualsEntities
{
    #region Territory Percentage Templates
    public class RulesTemplatesTerritoryPercentageTemplatesEntity : BaseEntity
    {
        public int? TerritoryPercentageTemplateId { get; set; }
        public string TerritoryPercentageTemplateDesc { get; set; }
        public Boolean? CopyFlag { get; set; }
    }
    #endregion

    #region Territory Percentage List
    public class RulesTemplatesTerritoryPercentageEntity : BaseEntity
    {
        public List<RulesTemplatesTerritoryPercentageDetailEntity> RulesTemplatesTerritoryPercentageDetailEntity { get; set; }
        public int CurrentPage { get; set; }
        public int PageCount { get; set; }
        public string TerritoryString { get; set; }
        public int PageNumber { get; set; }
        public int? TerritoryPercentTemplateId { get; set; }
        public int TotalRowCount { get; set; }
        public int? TerritoryPercentId { get; set; }
        public string TerritoryName { get; set; }
        public string Percentage { get; set; }
    }

    public class RulesTemplatesTerritoryPercentageDetailEntity : BaseEntity
    {
        public int? TerritoryPercentId { get; set; }
        public int? TerritoryPercentTemplateId { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public Decimal? Percentage { get; set; }
        public string TerritoryDesc { get; set; }
    }
    #endregion
}