using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getque_routeactivitydetail_Result
    {
        public int activity_id { get; set; }
        public int resp_dept_cd { get; set; }
        public int resp_job_title_cd { get; set; }
        public int approver_level_cd { get; set; }
        public int initial_status_cd { get; set; }
        public int status_cd_in_progress { get; set; }
        public string system_userid { get; set; }
        public decimal approval_limit { get; set; }
        public string dept_user_exist_ind { get; set; }        
    }
}
