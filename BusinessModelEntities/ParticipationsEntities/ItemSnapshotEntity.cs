using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class ItemSnapshotTreeModel : TreeNodeEntity
    {
        public ItemSnapshotTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public int StatementId { get; set; }
        public int? DayId { get; set; }
        public string CommonCode { get; set; }
        public decimal? DollarAmount { get; set; }
        public int SequenceNumber { get; set; }
        public int RowSequenceNumber { get; set; }
        public string ChildItemCode { get; set; }
        public string FullPath { get; set; }
    }

    public class ItemSnapshotEntity : BaseEntity
    {
        public int StatementId { get; set; }
        public int? DayId { get; set; }
        public string ItemCode { get; set; }
        public string ParentItemCode { get; set; }
        public string StatementItemDesc { get; set; }
        public string CommonCode { get; set; }
        public decimal? DollarAmount { get; set; }
        public int SequenceNumber { get; set; }
        public int RowSequenceNumber { get; set; }
        public string ChildItemCode { get; set; }
        public string FullPath { get; set; }
    }
}
