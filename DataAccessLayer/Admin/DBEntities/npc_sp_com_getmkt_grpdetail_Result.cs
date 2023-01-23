using System;

namespace DataAccessLayer.Admin.DBEntities
{


    public class npc_sp_com_getmkt_grpdetail_Result
    {
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
        public string created_by { get; set; }
        public System.DateTime created_dt { get; set; }
        public string revised_by { get; set; }
        public Nullable<System.DateTime> revised_dt { get; set; }
    }
}
