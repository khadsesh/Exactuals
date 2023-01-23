using System;
namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_stg_getusr_search_Result
    {
        public string system_userid { get; set; }
        public string fname { get; set; }
        public string lname { get; set; }
        public Nullable<int> dept_cd { get; set; }
        public string common_cd { get; set; }
        public string Active { get; set; }
        public string backup_userid { get; set; }
        public string backuser_nm { get; set; }
    }
}
