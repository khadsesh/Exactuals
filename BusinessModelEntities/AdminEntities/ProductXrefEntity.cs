using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{
    public class ProductXrefEntity : BaseEntity
    {
        public int ProductId { get; set; }
        public ProductXrefBaseEntity ProductDetail { get; set; }
        public List<ProductXrefBaseEntity> ProductXrefDetails { get; set; }
    }


    public class ProductXrefBaseEntity : BaseEntity
    {
        public int SGenNo { get; set; }
        public string SystemNumberId { get; set; }
        public string SystemProduct { get; set; }
        public string UPDNumber { get; set; }
        public string PICNumber { get; set; }
        public int ProductId { get; set; }
        public int VersionId { get; set; }
        public DateTime ProductEffDate { get; set; }
        public Nullable<DateTime> ProductExpDate { get; set; }
        public int Column1 { get; set; }
        public DateTime EffectiveDate { get; set; }
        public Nullable<DateTime> ExpiryDate { get; set; }        
        public string SelectionFormatCode { get; set; }
        public string SelectionLabelCode { get; set; }
        public string CrossRefrenceNumber { get; set; }
        public int PIT1800Id { get; set; }
        public bool ApplyXrefIndicator { get; set; }
    }

}
