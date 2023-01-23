using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getfin_terrdetail_Result
    {
        public string terr_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_type_desc { get; set; }
        public string terr_nm { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string valid_beg_dt { get; set; }
        public string valid_end_dt { get; set; }
        public string era_insert_userid { get; set; }
        public string era_insert_dt { get; set; }
        public string era_update_userid { get; set; }
        public string era_update_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
