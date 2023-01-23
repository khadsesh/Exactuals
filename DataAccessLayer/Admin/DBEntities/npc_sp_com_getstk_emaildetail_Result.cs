using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_emaildetail_Result
    {
        public int email_id { get; set; }
        public string email_addr { get; set; }
        public int system_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
