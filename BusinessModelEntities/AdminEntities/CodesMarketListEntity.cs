using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.AdminEntities
{
    public class CodesMarketListEntity : BaseEntity
    {
        public string Code { get; set; }
        public string Description { get; set; }
        public Nullable<bool> MarketDefault { get; set; }
        public int MarketIndicator { get; set; }
    }
}
