using System;
namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_keyxref_Result
    {
        public int sgenno { get; set; }
        public string sysnumid { get; set; }
        public string sysprod { get; set; }
        public string updnbr { get; set; }
        public string picnbr { get; set; }
        public int product_id { get; set; }
        public int version_id { get; set; }
        public DateTime prod_eff_dt { get; set; }
        public Nullable<DateTime> prod_exp_dt { get; set; }        
        public int No_column_name1 { get; set; }
        public DateTime eff_Dt { get; set; }
        public Nullable<DateTime> exp_dt { get; set; }
        public string selection_format_cd { get; set; }
        public string selection_label_cd { get; set; }
        public string cross_ref_num { get; set; }
        public int pit1800_id { get; set; }
    }
}
