using System;

namespace DataAccessLayer.Admin.DBEntities
{    
    public class npc_sp_com_getmkt_syscodedetail_Result
    {
        public int system_cd { get; set; }
        public string code_type_cd { get; set; }
        public string common_cd { get; set; }
        public Nullable<int> code_len { get; set; }
        public string system_code_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public Nullable<int> sort1 { get; set; }
        public Nullable<int> sort2 { get; set; }
        public string exp_comment { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
