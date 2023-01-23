using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class CodesMarketGroupMatrixEntity : BaseEntity
    {
        public int SelectIndicator { get; set; }
        public int MarketIndicator { get; set; }
        public string MadeForMarketCode { get; set; }
        public string MadeForMarketDescription { get; set; }
        public string ReleaseToMarketGroupCode { get; set; }
        public string ReleaseToMarketGroupDescription { get; set; }
        public string ApplicationCode { get; set; }


    }
}
