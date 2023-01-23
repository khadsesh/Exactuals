using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.Common
{
    public class ProductSearchTreeModel : TreeNodeEntity
    {
        public ProductSearchTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public int ProductId { get; set; }
        public string ProductTitle { get; set; }
        public Nullable<int> ResultViewType { get; set; }
        public string ReportGroupCode { get; set; }
        public int SearchType { get; set; }
        public Nullable<int> MPMNumberType { get; set; }
        public string MPMNumber { get; set; }
        public string SeriesDescription { get; set; }
        public string SeasonDescription { get; set; }
        public string EpisodeTitle { get; set; }
        public string ProductTypeCode { get; set; }
        public Nullable<int> StakeholderId { get; set; }
        public string PPCNumber { get; set; }
        public Nullable<char> ShowIndex { get; set; }
        public int Debug { get; set; }
        public string TitleDescription { get; set; }
        public char ExpiredIndex { get; set; }
    }
}