namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getsec_role_Result
    {
        public int role_id { get; set; }
        public string role_desc { get; set; }
        public bool pii_mask_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
