using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_product_Result
    {
        public int product_id { get; set; }
        public string product_title { get; set; }
        public DateTime? photo_begin_dt { get; set; }
        public DateTime? eff_dt { get; set; }
        public DateTime? exp_dt { get; set; }
        public string color_ind { get; set; }
        public string picnbr { get; set; }        
        public string family_mpm_number { get; set; }        
        public string product_mpm_number { get; set; }        
        public string issue_mpm_number { get; set; }               
        public string episode_mpm_number { get; set; }
        public int parent_id { get; set; }
        public int child_id { get; set; }
        public string title_desc { get; set; }
        public int sort { get; set; }
        public char expired_ind { get; set; }
        public string mpm_number { get; set; }
    }
}
