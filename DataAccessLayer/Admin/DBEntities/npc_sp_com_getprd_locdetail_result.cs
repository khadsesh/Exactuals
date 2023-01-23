namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_locdetail_Result
    {
        public int product_id { get; set; }
        public string pay_tax_cd { get; set; }
        public decimal days_at_location { get; set; }
        public string tax_abbr { get; set; }
        public string tax_area { get; set; }        
        public bool default1 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
