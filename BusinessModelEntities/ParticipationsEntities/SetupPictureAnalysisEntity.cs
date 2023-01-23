using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{
    public class SetupPictureAnalysisHeadingsTreeModel : TreeNodeEntity
    {
        public SetupPictureAnalysisHeadingsTreeModel()
        {
            NodeFullPath = new List<int>();
        }
        public string NodeType { get; set; }
        public int Column3Id { get; set; }
        public int Column2Id { get; set; }
        public int Column1Id { get; set; }
        public string RptCode { get; set; }
    }

    public class SetupPictureAnalysisHeadingsEntity : BaseEntity
    {
        public string Description { get; set; }
        public int SpIndicator { get; set; }
        public int Column3Id { get; set; }
        public int Column2Id { get; set; }
        public int Column1Id { get; set; }
        public string RptCode { get; set; }
        public int Level { get; set; }
        public int ColumnId { get; set; }
        public string ItemCode { get; set; }
        public string ItemDesc { get; set; }
        public bool UnassignInd { get; set; }
        public string ItemCodeLike { get; set; }
        public string ItemDescLike { get; set; }
        public List<PictureAnalysisAssignItemEntity> AssignRemoveEntity { get; set; }
    }

    public class PictureAnalysisAssignItemEntity : BaseEntity
    {
        public string AssignItemCode { get; set; }
        public string UnassignItemCode { get; set; }
        public bool Mode { get; set; }
    }

    public class SetupPictureAnalysisProfAnalysisEntity : BaseEntity
    {
        public int? CallerId { get; set; }
        public string RowDescription { get; set; }
        public int ExpId { get; set; }
        public int SequenceNumber { get; set; }
        public string StringSequence { get; set; }
        public string ItemCode { get; set; }
        public string ItemDesc { get; set; }
        public string AssignUnassignInd { get; set; }
        public string ItemCodeLike { get; set; }
        public string ItemDescLike { get; set; }
        public List<PictureAnalysisAssignItemEntity> AssignRemoveEntity { get; set; }
    }

    public class SetupPictureAnalysisEntity : BaseEntity
    {
        public SetupPictureAnalysisEntity()
        {
            AssignRemoveEntity = new List<PictureAnalysisAssignRemoveEntity>();
        }
        public string Description { get; set; }
        public int RowNumber { get; set; }
        public string RptCode { get; set; }
        public int TerrTemplateId { get; set; }
        public int IndentLevel { get; set; }
        public bool BreakoutIndicator { get; set; }
        public string RegionCode { get; set; }
        public string RegionName { get; set; }
        public string SourceCode { get; set; }
        public string SourceDesc { get; set; }
        public string ShowIndicator { get; set; }
        public string DetailMode { get; set; }
        public string LabelCode { get; set; }
        public string LabelDescription { get; set; }
        public int DistChannelId { get; set; }
        public string DistChannelDesc { get; set; }
        public string Mode { get; set; }
        public string AssignInd { get; set; }
        public List<PictureAnalysisAssignRemoveEntity> AssignRemoveEntity { get; set; }
    }

    public class PictureAnalysisAssignRemoveEntity : BaseEntity
    {
        public string Status { get; set; }
        public string LblCode { get; set; }
        public string DistId { get; set; }
    }

    public class SetupPictureAnalysisSchedulePreviewEntity : BaseEntity
    {
        public string RptCode { get; set; }
        public string ColumnIndicator { get; set; }
        public string Description { get; set; }
        public int? Col2 { get; set; }
        public int? Col3 { get; set; }
        public int Col3Id { get; set; }
        public int Col1 { get; set; }
        public int Col2Id { get; set; }
        public int Col1Number { get; set; }
        public int IndentLevel { get; set; }
        public bool BreakoutIndicator { get; set; }
        public bool? TerrIndicator { get; set; }
        public bool? R2mIndicator { get; set; }
        public int RowIndicator { get; set; }
    }
}
