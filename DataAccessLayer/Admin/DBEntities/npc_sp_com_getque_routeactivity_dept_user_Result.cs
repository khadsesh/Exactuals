using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getque_routeactivity_dept_user_Result
    {       
        public string route_desc { get; set; }
        public string activity_desc { get; set; }
        public string activity_dept { get; set; }
        public string sctivity_job_title { get; set; }
        public string job_title_cd { get; set; }
        public string CP_default_userid { get; set; }
        public string HV_default_userid { get; set; }
        public string TH_default_userid { get; set; }
        public string TV_default_userid { get; set; }
        public string LN_default_userid { get; set; }

    }

}
