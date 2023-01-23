using System;
namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getque_conroutelst_Result
    {
        public string oblig { get; set; }
        public string contract_group_desc { get; set; }
        public string sname { get; set; }
        public string part_group_type_desc { get; set; }
        public string financial_status { get; set; }
        public bool priority { get; set; }
        public bool litigation { get; set; }
        public bool audit { get; set; }
        public string period { get; set; }
        public string due_date { get; set; }
        public string grace_period { get; set; }
        public string initial_status { get; set; }
        public string route_desc { get; set; }
        public string job_category { get; set; }
        public string assignee_user { get; set; }
        public int? dept_cd { get; set; }
        public int? job_title_cd { get; set; }
        public string assignee_userid { get; set; }
        public string reason_desc { get; set; }
        public string approver_level { get; set; }
        public string route_type { get; set; }
        public string process_window_name { get; set; }
        public bool popup_ind { get; set; }
        public int? group_id { get; set; }
        public int? contract_id { get; set; }
        public int? route_activity_id { get; set; }
        public int? route_id { get; set; }
        public int? seq_nbr { get; set; }
        public string color_ind { get; set; }
        public int? route_control_id { get; set; }
        public char enable_reassign_ind { get; set; }
        public char enable_route_ind { get; set; }
        public int? sort_ind { get; set; }
        public int? prior_sort_ind { get; set; }
        public string ord_due_dt { get; set; }
        public int? sort_prior_ind { get; set; }
        public int? sort_financial_status { get; set; }
        public int? sort_audit_ind { get; set; }
        public string email_file_name { get; set; }
    }

    public class npc_sp_par_getque_stmtroutedetail_Result
    {
        public int route_id { get; set; }
    }

    public class npc_sp_par_getque_stmtroute_activity_lst_Result
    {
        public int resp_dept_cd { get; set; }
        public int resp_job_title_cd { get; set; }
        public string dept_desc { get; set; }
        public string job_title { get; set; }
        public string assigned_to_userid { get; set; }
        public int seq_nbr { get; set; }
        public int activity_id { get; set; }
    }

    public class npc_sp_par_updque_stmtroute_apply_Result
    { }

    public class npc_sp_par_getque_stmtroute_processind_Result
    {
        public string do_not_process_ind { get; set; }
    }

    public class npc_sp_par_updque_OTSroute_apply_Result { }

    public class npc_sp_par_getque_con_reroute_Result
    {
        public string route_desc { get; set; }
        public int route_control_id { get; set; }
        public int seq_nbr { get; set; }
        public char disable_activity_ind { get; set; }
        public bool current_activity_ind { get; set; }
        public string assigned_to_userid { get; set; }
        public int resp_dept_cd { get; set; }
        public int resp_job_title_cd { get; set; }
        public string dept_cd { get; set; }
        public string job_title { get; set; }
        public string activity_desc { get; set; }
        public string approver { get; set; }
        public string initial_status { get; set; }
        public char disable_all_activities_ind { get; set; }
    }


    public class npc_sp_par_updque_assign_grp_to_processing_manager_Result
    {

    }

}