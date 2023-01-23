using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class FinancialTblsTerrTypeCdsEntity : BaseEntity
    {
        public string TerrTypeCd { get; set; }
        public string TerrTypeDesc { get; set; }
        public string Action { get; set; }
        
    }
}
