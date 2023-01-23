using System;

namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_com_tc_user_preference_Result
    {
        public int preferenceId { get; set; }
        public string system_userid { get; set; }
        public string controllerName { get; set; }
        public string preferenceKey { get; set; }
        public string preferenceValue { get; set; }
        public string created_by { get; set; }
        public Nullable<int> ApplicationId { get; set; }
    }
}
