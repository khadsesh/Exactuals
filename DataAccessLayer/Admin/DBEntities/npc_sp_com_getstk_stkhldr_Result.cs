namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_stkhldr_Result
    {
        public int? stk_id { get; set; }
        public string Name { get; set; }
        public string Role { get; set; }
        public int? name_id { get; set; }
        public string taxid { get; set; }
        public string empl_class { get; set; }
        public string empl_id { get; set; }
        public string Talent { get; set; }
        public string SSN { get; set; }
        public int? Talent_name_id { get; set; }
        public int? stk_role_cd { get; set; }
        public string email_addr { get; set; }
        public int? Email_id { get; set; }
        public int? stmt_delivery_method_cd { get; set; }
        public string common_cd { get; set; }
        public string vendor_id { get; set; }
        public short? empl_rcd { get; set; }
        public int? New_Flag { get; set; }               
        public string sap_vendorId { get; set; }
        public int? addr_id { get; set; }
        public string addr_line1 { get; set; }
        public string addr_line2 { get; set; }
        public string addr_line3 { get; set; }
        public int? default_ind { get; set; }
        public int? pymt_delivery_cd_default { get; set; }
        public int? pymt_method_cd_default { get; set; }
        public int? stk_role_id { get; set; }        
        public string wire_aba_nbr { get; set; }
        public string company { get; set; }
    }
}
