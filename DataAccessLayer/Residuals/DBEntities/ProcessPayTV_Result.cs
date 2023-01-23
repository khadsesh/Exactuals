namespace DataAccessLayer.Residuals.DBEntities
{
    #region Process PayTV Maintenance
    public class npc_sp_res_updTV_paytvlst_Result
    {
        public int exhibition_ptv_id { get; set; }
        public string product_title { get; set; }
        public string telecast_dt { get; set; }
        public string exhibition_dt { get; set; }
        public string wga_due_dt { get; set; }
        public string wga_complete_ind { get; set; }
        public string dga_due_dt { get; set; }
        public string dga_complete_ind { get; set; }
    }

    public class npc_sp_res_getTV_paytvdetail_Result
    {
        public string product_title { get; set; }
        public string telecast_dt { get; set; }
        public string exhibition_dt { get; set; }
        public string wga_due_dt { get; set; }
        public string wga_complete_ind { get; set; }
        public string dga_due_dt { get; set; }
        public string dga_complete_ind { get; set; }
    }

    public class npc_sp_res_updTV_paytvdetail_Result { }
    #endregion

    #region Process PayTV Subscriber Maintenance
    public class npc_sp_res_getcon_tabsubmaint_lst_Result { }

    public class npc_sp_res_getcon_tabsubmaint_detail_Result
    {
        public string service_type_nm { get; set; }
        public decimal? subscriber_count { get; set; }
        public string subscriber_count_id { get; set; }
        public string service_type_cd { get; set; }
    }

    public class npc_sp_res_updcon_tabsubmaint_detail_Result { }

    public class npc_sp_res_getcon_tabsubmaint_lst_extract_net_Result { }
    #endregion
}