using BusinessModelEntities.HelperClasses;
using System.Collections.Generic;

namespace BusinessModelEntities.BaseEntities
{
    public abstract class BaseEntity : IndexedListItem
    {
        public string Createdby { get; set; }

        public string CreatedDate { get; set; }

        public string RevisedBy { get; set; }

        public string RevisedDate { get; set; }

        public ActionFlags Flag { get; set; }

        public bool PreserveSearchContext { get; set; }
    }

    public abstract class NodeBaseEntity : BaseEntity
    {
        public string NodeId { get; set; }
        public string NodeId1 { get; set; }
        public string NodeParentId { get; set; }
        public string NodeParentId1 { get; set; }
        public int NodeLevelNumber { get; set; }
        public string NodeDescription { get; set; }
        public List<int> NodeFullPath { get; set; }
    }
    public abstract class TreeNodeEntity : NodeBaseEntity
    {
        public TreeNodeEntity()
        {
            ChildNodes = new List<NodeBaseEntity>();
        }
        public List<NodeBaseEntity> ChildNodes { get; set; }
    }
}
