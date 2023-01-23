using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getque_routeactivitylist_Result
    {
        public string route_desc { get; set; }
        public string dept_desc { get; set; }
        public string route_type_desc { get; set; }
        public string skill_desc { get; set; }
        public string review_by { get; set; }

        public int seq_nbr { get; set; }
        public int route_activity_id { get; set; }
        public string res_job_title { get; set; }
        public string activity_desc { get; set; }
        public string approval_level_cd { get; set; }
        public string init_status { get; set; }
        public string status_in_progress { get; set; }
        public string fullname { get; set; }
        public decimal approval_limit { get; set; }
                
    }
}
