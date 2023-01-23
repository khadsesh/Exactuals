using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getfin_terrlst_Result
    {
        public string ID { get; set; }
        public string ID2 { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string terr_type_cd { get; set; }
        public int level_no { get; set; }
        public string valid_beg_dt { get; set; }
        public string valid_end_dt { get; set; }
        public string root_terr { get; set; }
        public string terr_nm { get; set; }

    }
}
