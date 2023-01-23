using BusinessModelEntities.BaseEntities;
using System;

namespace BusinessModelEntities.DataStagingEntities
{
    public class MappingTablesR2MCommon : BaseEntity
    {
        public string R2MCode { get; set; }
        public string R2MDescription { get; set; }
        public string Indicator { set; get; }
        public string EffectiveDate { set; get; }
        public string GridIndicator { get; set; }
    }

    public class MappingTablesR2MEntity : MappingTablesR2MCommon
    {
        public string MarketCode { set; get; }
        public string ServerDate { get; set; }
        public DateTime? R2MXrefEffectivedate { set; get; }
        public string Map { get; set; }
        public string FeederEffectiveDate { get; set; }
        public string XrefR2mCode { get; set; }
        public string XrefEffectiveDate { get; set; }
        public string XrefExpiryDate { get; set; }
        public string ParisR2MCode { get; set; }
        public string ParisR2MDescription { get; set; }
        public string FeederR2MCode { get; set; }
        public string FeederR2MDescription { get; set; }
    }

    public class MappingTablesR2MMaintEntity : MappingTablesR2MCommon
    {
        public string MarketDescription { set; get; }
        public string NoColumnName2 { set; get; }
        public string NoColumnName3 { set; get; }
        public int? HVIndicator { set; get; }
        public string SapMarketCode { set; get; }
        public string SapMarketDescription { set; get; }
        public string POldR2MCode { set; get; }
        public string PoldR2MDesc { set; get; }
        public string MarketCode { set; get; }
        public string PrimMktDescription { set; get; }
        public string Source { set; get; }
    }
}