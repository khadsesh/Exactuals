using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{

    public class GLItemBase : BaseEntity
    {
        public string ItemCode { get; set; }
        public string ItemDescription { get; set; }
        public Nullable<int> ItemCategoryCode { get; set; }
    }
    public class CodesGLItemEntity : GLItemBase
    {
        public string RootItem { get; set; }
        public int LevelNumber { get; set; }
        public string GLIND { get; set; }
        public string Hierarchy { get; set; }
        public Nullable<int> StatementSectionCode { get; set; }
        public Nullable<int> SectionOperator { get; set; }
        public int ModuleType { get; set; }
        public int? StatementId { get; set; }
        public string GLCode { get; set; }
        public string StatementItemCode { get; set; }
        public string StatementItemDesc { get; set; }        
        public string VersionId { get; set; }
    }

    public class CodesGLItemDetail : GLItemBase
    {
        public CodesGLItemDetail()
        {
            NodeFullPath = new List<string>();
        }

        public string GLItemCode { get; set; }
        public int DontDrop { get; set; }
        public string ChildKey { get; set; }
        public string ParentKey { get; set; }
        public int Level { get; set; }
        public string TypeIndex { get; set; }
        public string Key1 { get; set; }
        public string Key2 { get; set; }
        public int GLIND { get; set; }
        public List<CodesGLItemTreeview> TreeViewData { get; set; }
        public int ParentLevelNumber { get; set; }
        public string EventCode { get; set; }
        public Nullable<int> ExpressionId { get; set; }
        public string UnitOfMeasurementCode { get; set; }
        public bool AutoInd { get; set; }
        public int SalesCategoryCode { get; set; }
        public int StatementSectionCode { get; set; }
        public int SectionOperator { get; set; }
        public string GLSourceCode { get; set; }
        public string GLCode { get; set; }
        public string GLDescription { get; set; }
        public string LevelStr { get; set; }
        public string FormattedEffectiveDate { get; set; }
        public string FormattedExpirationDate { get; set; }
        public Nullable<DateTime> EffectiveDate { get; set; }
        public Nullable<DateTime> ExpirationDate { get; set; }
        public string TableColumn { get; set; }
        public Nullable<int> EffectiveDayId { get; set; }
        public Nullable<int> ExpireDayId { get; set; }
        public string GLStr { get; set; }
        public List<CodesGLItemList> GLItemList { get; set; }
        public MoveGLItem MoveGLItem { get; set; }
        public GLSearchItemDescription GLSearchItemDescription { get; set; }
        public List<GLItemAssignRemove> GLItemAssignRemove { get; set; }

        public List<string> NodeFullPath { get; set; }
    }

    public class CodesGLItemTreeview : CodesGLItemDetail
    {
        public List<CodesGLItemDetail> ChildItem = new List<CodesGLItemDetail>();
    }

    public class CodesGLItemList
    {
        public string GLSourceCode { get; set; }
        public string GLCode { get; set; }
    }

    public class MoveGLItem
    {
        public string FromParentItemCode { get; set; }
        public string FromItemCode { get; set; }
        public string ToItemCode { get; set; }
        public int ToItemLevel { get; set; }
    }

    public class GLSearchItemDescription : CodesGLItemList
    {
        public string GLDescription { get; set; }
        public string Level1 { get; set; }
        public string Level2 { get; set; }
        public string Level3 { get; set; }
        public string Level4 { get; set; }
        public string Level5 { get; set; }
        public string Level6 { get; set; }
        public string ItemCode { get; set; }
        public int CountAIndicator { get; set; }
    }

    public class GLItemAssignRemove
    {
        public string GLSource { get; set; }
        public string GLCode { get; set; }
        public bool Mode { get; set; }
    }
}

