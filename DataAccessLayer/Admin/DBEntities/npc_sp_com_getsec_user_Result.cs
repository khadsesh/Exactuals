namespace DataAccessLayer.Admin.DBEntities
{
    using System;

    public class npc_sp_com_getsec_user_Result
    {
        public string fullname { get; set; }
        public string system_userid { get; set; }
        public string active { get; set; }
        public string common_cd { get; set; }
        public Nullable<decimal> min_daily_hours { get; set; }
        public string domain_name { get; set; }
        public int? domain_cd { get; set; }
    }
}
