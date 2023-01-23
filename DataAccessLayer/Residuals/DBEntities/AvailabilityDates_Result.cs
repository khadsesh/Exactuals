using System;
namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_get_product_availablity_date_edit_mode_Result
    {
        public int? product_id { get; set; }
        public string mpm_number { get; set; }
        public string family_title { get; set; }
        public string product_title { get; set; }
        public string issue_title { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public int? platform_id { get; set; }
        public string platform_name { get; set; }
        public DateTime? availability_from { get; set; }
        public DateTime? availability_to { get; set; }
        public int? avail_id { get; set; }
    }

    public class npc_sp_res_get_product_availablity_date_add_mode_Result
    {
        public int? product_id { get; set; }
        public string mpm_number { get; set; }
        public string family_title { get; set; }
        public string product_title { get; set; }
        public string issue_title { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public int? platform_id { get; set; }
        public string platform_name { get; set; }
        public DateTime? availability_from { get; set; }
        public DateTime? availability_to { get; set; }
        public int? avail_id { get; set; }
    }

    public class npc_sp_res_upd_product_availablity_date_Result
    {
        public string Error_Num { get; set; }
    }
}