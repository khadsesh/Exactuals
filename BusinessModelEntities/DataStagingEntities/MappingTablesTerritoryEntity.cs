using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesTerritoryCommonEntity : BaseEntity
    {
        public string R2MCode { get; set; }
        public string MFMCode { get; set; }
        public string TerritoryCode { get; set; }
        public string LanguageCode { get; set; }
        public string TableIndicator { get; set; }
        public string EffectiveDate { get; set; }
        public string EraTerritoryCode { get; set; }
        public string SubBranch { get; set; }
        public string BranchTitle { get; set; }
        public string BusinessUnit { get; set; }
    }

    public class MappingTablesTerritoryEntity : MappingTablesTerritoryCommonEntity
    {
        public MappingTablesTerritoryEntity()
        {
            this.TerritoryDetail = new MappingTablesTerritoryDetailEntity();
        }        
        public List<MappingTablesTerritoryMappingEntity> TerritoryFeederSystemList { get; set; }
        public List<MappingTablesTerritoryMappingEntity> TerritoryList { get; set; }
        public MappingTablesTerritoryDetailEntity TerritoryDetail { get; set; }
        public List<MappingTablesTerritoryMaintenanceEntity> TerritoryMaintenanceList { get; set; }
        public MappingTablesTerritoryMaintenanceEntity TerritoryMaintenanceDetail { get; set; }
    }

    public class MappingTablesTerritoryMappingEntity : MappingTablesTerritoryCommonEntity
    {
        public string PseudoChildId { get; set; }
        public string PseudoParentId { get; set; }
        public string ChildId { get; set; }
        public string ParentId { get; set; }
        public string ShortName { get; set; }
        public string Title { get; set; }
        public int MappedIndicator { get; set; }        
        public string RootTerritory { get; set; }
        public int LevelNumber { get; set; }
        public string Territory { get; set; }
        public string TerritoryTypeCode { get; set; }
    }

    public class MappingTablesTerritoryDetailEntity : MappingTablesTerritoryCommonEntity
    {
        public string AlternateTerritoryCode { get; set; }
        public string AlternateTerritoryCode2 { get; set; }
        public string XrefEffectiveDate { get; set; }
        public string XrefExpireDate { get; set; }
        public string CountryCode { get; set; }
        public string CountryTitle { get; set; }
        public string TVGLTerritoryCode { get; set; }
        public string TVGLTerritoryName { get; set; }
        public string SAPTerritoryCode { get; set; }
        public string SAPTerritoryDescription { get; set; }
        public string VPTerritoryCode { get; set; }
        public string VPTerritoryName { get; set; }
        public string TerritoryName { get; set; }
        public string TerritoryTypeDescription { get; set; }
    }

    public class MappingTablesTerritoryMaintenanceCommonEntity : MappingTablesTerritoryCommonEntity
    {
        public string TerritoryCodeDescription { get; set; }        
        public string SubBranchDescription { get; set; }
        public string Region { get; set; }
        public string Country { get; set; }
        public string State { get; set; }
        public string Language { get; set; }

    }

    public class MappingTablesTerritoryMaintenanceEntity: MappingTablesTerritoryMaintenanceCommonEntity
    {
        public MappingTablesTerritoryMaintenanceEntity()
        {
            NewValues = new MappingTablesTerritoryMaintenanceCommonEntity();
            OldValues = new MappingTablesTerritoryMaintenanceCommonEntity();
        }
        public MappingTablesTerritoryMaintenanceCommonEntity NewValues { get; set; }
        public MappingTablesTerritoryMaintenanceCommonEntity OldValues { get; set; }
        public string RCTerritory { get; set; }
        public string VPTerritory { get; set; }
        public string TVTerritory { get; set; }
        public string SAPTerritory { get; set; }       
        public string Name { get; set; }
    }
}