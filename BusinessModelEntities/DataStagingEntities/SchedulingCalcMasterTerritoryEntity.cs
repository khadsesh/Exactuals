using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class SchedulingCalcMasterTerritoryEntity : SchedulingCalcMasterTerritoryDetailEntity
    {
        public SchedulingCalcMasterTerritoryEntity()
        {
            territoryList = new List<SchedulingCalcMasterTerritoryDetailEntity>();
            savedTerritoryList = new List<SchedulingCalcMasterSavedTerritoryEntity>();
        }
        public List<SchedulingCalcMasterTerritoryDetailEntity> territoryList { get; set; }
        public List<SchedulingCalcMasterSavedTerritoryEntity> savedTerritoryList { get; set; }
        public Boolean SelectAll { get; set; }
        public string SelectedTerritoryIds { get; set; }
        public string Deliminator { get; set; }
    }

    public class SchedulingCalcMasterTerritoryDetailEntity : TerritoryBase
    {
        public string TerritoryParentId { get; set; }
        public string LanguageCode { get; set; }
        public string TerritoryTypeCode { get; set; }
        public string TerritoryName { get; set; }
        public string RootTerritory { get; set; }
    }

    public class SchedulingCalcMasterSavedTerritoryEntity : TerritoryBase
    {
    }

    public class TerritoryBase : BaseEntity
    {
        public string ShortName { get; set; }
        public string TerritoryId { get; set; }
        public int LevelNo { get; set; }
        public string Source { get; set; }
        public int TerritoryTemplateId { get; set; }
    }

    public class SaveTerritoryEntity
    {
        public string DelimitedString { get; set; }
        public string Delimitor { get; set; }
        public string Source { get; set; }
        public int TemplateId { get; set; }
        public int SelectAll { get; set; }
    }
}