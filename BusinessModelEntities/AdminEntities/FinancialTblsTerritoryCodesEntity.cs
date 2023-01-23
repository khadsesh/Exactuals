using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialTblsTerritoryCodesBase : BaseEntity
    {
        public FinancialTblsTerritoryCodesBase()
        {
            NodeFullPath = new List<string>();
        }
        public string LanguageCode { get; set; }
        public string LanguageName { get; set; }
        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public string TerritoryTypeCode { get; set; }
        public string TerritoryId { get; set; }
        public string TerritoryParentId { get; set; }
        public string RootTerritory { get; set; }
        public int LevelNo { get; set; }
        public List<string> NodeFullPath { get; set; }
        public string ShortName { get; set; }
    }

    public class FinancialTblsTerritoryCodesEntity : FinancialTblsTerritoryCodesBase
    {
        public string TerritoryTypeDescription { get; set; }
        public string ValidBeginingDate { get; set; }
        public string ValidEndDate { get; set; }
        public string EraInsertUserId { get; set; }
        public string EraInsertDate { get; set; }
        public string EraUpdateUserId { get; set; }
        public string EraUpdateDate { get; set; }
        public string OriginalTerritoryCode { get; set; }
        public string CalledFromFlyOff { get; set; }
        public MoveTerritoryCodes MoveTerritoryCodes { get; set; }
        public List<FinancialTblsTreeView> TreeViewData { get; set; }
        public List<FinancialTblsTerritoryCodesBase> ExportToExelData { get; set; }
    }

    public class FinancialTblsTreeView : FinancialTblsTerritoryCodesBase
    {
        public List<FinancialTblsTerritoryCodesBase> ChildItem = new List<FinancialTblsTerritoryCodesBase>();
    }

    public class MoveTerritoryCodes
    {
        public string CopyMoveIndicator { get; set; }
        public string SourceTerritoryRootCode { get; set; }
        public string SourceTerritoryCode { get; set; }
        public string SourceTerritoryTypeCode { get; set; }
        public string DestinationTerritoryRootcode { get; set; }
        public string DestinationTerritoryCode { get; set; }
        public string DestinationTerritoryTypeCode { get; set; }
        public string SuperTerritoryCode { get; set; }
    }

}

