using System;

namespace DataAccessLayer.Participations.DBEntities
{
    #region Processing Manager Queue
    public class npc_sp_pmq_chk_getcells_references_Result
    {
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public int No_column_name3 { get; set; }
    }

    public class npc_sp_pmq_upd_batch_processing_order_Result
    {
    }

    public class npc_sp_pmq_getque_max_proc_order_Result
    {
        public int No_column_name1 { get; set; }
    }

    public class npc_sp_pmq_upd_batch_hold_status_Result
    {
    }

    public class npc_sp_pmq_getfiltered_que_lst_Result
    {
        public int process_mgr_queue_id { get; set; }
        public int processing_mgr_period_id { get; set; }
        public int processing_order { get; set; }
        public int group_id { get; set; }
        public string group_name { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public bool hold_ind { get; set; }
        public string job_status1 { get; set; }
        public string priority { get; set; }
        public bool cost_recon_rpt_ind { get; set; }
        public bool drilldown_rpt_ind { get; set; }
        public string assigned_user_of_next_route_step { get; set; }
        public string processing_period { get; set; }
    }

    public class npc_sp_pmq_manage_batch_submission_Result
    {
        public string CurrentStatus { get; set; }
    }

    public class npc_sp_pmq_getque_lst_Result
    {
        public int process_mgr_queue_id { get; set; }
        public int processing_mgr_period_id { get; set; }
        public int processing_order { get; set; }
        public int group_id { get; set; }
        public string group_name { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public bool hold_ind { get; set; }
        public string job_status1 { get; set; }
        public string priority { get; set; }
        public bool cost_recon_rpt_ind { get; set; }
        public bool drilldown_rpt_ind { get; set; }
        public string assigned_user_of_next_route_step { get; set; }
        public string processing_period { get; set; }
    }

    #endregion

    #region Processing Manager History


    public class npc_sp_pmq_get_hist_lst_Result
    {
        public string group_name { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public string day_id { get; set; }
        public string change_date { get; set; }
        public string job_status { get; set; }
        public string comments { get; set; }
    }

    public class npc_sp_pmq_getque_hist_lst_Result
    {
        public string group_name { get; set; }
        public string actual_submit_dt { get; set; }
        public string completed_dt { get; set; }
        public string Day_id { get; set; }
        public string job_status { get; set; }
        public string comments { get; set; }
    }
    #endregion

    #region Blackout Windows
    public class npc_sp_pmq_Get_Blackout_details_Result
    {
        public int blackout_id { get; set; }
        public string description { get; set; }
        public string start_window { get; set; }
        public string end_window { get; set; }
        public Boolean is_recur { get; set; }
        public string recurr_type { get; set; }
        public string recur_range_start_date { get; set; }
        public string recur_range_end_date { get; set; }
        public string recur_start_time { get; set; }
        public string recur_end_time { get; set; }
        public Boolean recur_with_end_date { get; set; }
        public Boolean recur_no_end_date { get; set; }
        public Boolean recur_end_after { get; set; }
        public int? recur_end_after_occurences { get; set; }
        public string daily_recur_day { get; set; }
        public int? daily_recur_every_number_of_days { get; set; }
        public string daily_every_weekday { get; set; }
        public string daily_number_of_occurences { get; set; }
        public int? weekly_recur_every_number_of_weeks { get; set; }
        public Boolean weekly_recur_sunday { get; set; }
        public Boolean weekly_recur_monday { get; set; }
        public Boolean weekly_recur_tuesday { get; set; }
        public Boolean weekly_recur_wednesday { get; set; }
        public Boolean weekly_recur_thursday { get; set; }
        public Boolean weekly_recur_friday { get; set; }
        public Boolean weekly_recur_saturday { get; set; }
        public string weekly_number_of_occurrences { get; set; }
        public string monthly_recur_day_of_every_month { get; set; }
        public int? monthly_recur_day_of_month { get; set; }
        public int? monthly_recur_every_number_of_months { get; set; }
        public string monthly_recur_freq_day_of_month { get; set; }
        public int? monthly_recur_frequency_day_of_week { get; set; }
        public int? monthly_recur_day_of_week { get; set; }
        public int? monthly_recur_dow_every_number_of_months { get; set; }
        public string monthly_number_of_occurrences { get; set; }
        public string yearly_recur_every_day_of_month { get; set; }
        public int? yearly_recur_month { get; set; }
        public int? yearly_recur_day_of_month { get; set; }
        public string yearly_recur_freq_day_of_month { get; set; }
        public int? yearly_recur_frequency_day_of_week { get; set; }
        public int? yearly_recur_day_of_week { get; set; }
        public int? yearly_recur_month_of_year { get; set; }
        public string number_of_yearly_occurrences { get; set; }
        public string comments { get; set; }
    }

    public class npc_sp_pmq_getfiltered_blackout_lst_Result
    {
        public int blackout_id { get; set; }
        public string description { get; set; }
        public string start_window { get; set; }
        public string end_window { get; set; }
        public Boolean is_recur { get; set; }
        public string recurr_type { get; set; }
        public string recur_range_start_date { get; set; }
        public string recur_range_end_date { get; set; }
        public string recur_start_time { get; set; }
        public string recur_end_time { get; set; }
        public Boolean recur_with_end_date { get; set; }
        public Boolean recur_no_end_date { get; set; }
        public Boolean recur_end_after { get; set; }
        public int? recur_end_after_occurences { get; set; }
        public string daily_recur_day { get; set; }
        public int? daily_recur_every_number_of_days { get; set; }
        public string daily_every_weekday { get; set; }
        public string daily_number_of_occurences { get; set; }
        public int? weekly_recur_every_number_of_weeks { get; set; }
        public Boolean weekly_recur_sunday { get; set; }
        public Boolean weekly_recur_monday { get; set; }
        public Boolean weekly_recur_tuesday { get; set; }
        public Boolean weekly_recur_wednesday { get; set; }
        public Boolean weekly_recur_thursday { get; set; }
        public Boolean weekly_recur_friday { get; set; }
        public Boolean weekly_recur_saturday { get; set; }
        public string weekly_number_of_occurrences { get; set; }
        public string monthly_recur_day_of_every_month { get; set; }
        public int? monthly_recur_day_of_month { get; set; }
        public int? monthly_recur_every_number_of_months { get; set; }
        public string monthly_recur_freq_day_of_month { get; set; }
        public int? monthly_recur_frequency_day_of_week { get; set; }
        public int? monthly_recur_day_of_week { get; set; }
        public int? monthly_recur_dow_every_number_of_months { get; set; }
        public string monthly_number_of_occurrences { get; set; }
        public string yearly_recur_every_day_of_month { get; set; }
        public int? yearly_recur_month { get; set; }
        public int? yearly_recur_day_of_month { get; set; }
        public string yearly_recur_freq_day_of_month { get; set; }
        public int? yearly_recur_frequency_day_of_week { get; set; }
        public int? yearly_recur_day_of_week { get; set; }
        public int? yearly_recur_month_of_year { get; set; }
        public string number_of_yearly_occurrences { get; set; }
        public string comments { get; set; }

    }

    public class npc_sp_pmq_Get_Blackout_editdetails_Result
    {
        public int blackout_id { get; set; }
        public string description { get; set; }
        public string start_window { get; set; }
        public string end_window { get; set; }
        public Boolean is_recur { get; set; }
        public string recurr_type { get; set; }
        public string recur_range_start_date { get; set; }
        public string recur_range_end_date { get; set; }
        public string recur_start_time { get; set; }
        public string recur_end_time { get; set; }
        public Boolean recur_with_end_date { get; set; }
        public Boolean recur_no_end_date { get; set; }
        public Boolean recur_end_after { get; set; }
        public int? recur_end_after_occurences { get; set; }
        public Boolean daily_recur_day { get; set; }
        public int? daily_recur_every_number_of_days { get; set; }
        public Boolean daily_every_weekday { get; set; }
        public string daily_number_of_occurences { get; set; }
        public int? weekly_recur_every_number_of_weeks { get; set; }
        public Boolean weekly_recur_sunday { get; set; }
        public Boolean weekly_recur_monday { get; set; }
        public Boolean weekly_recur_tuesday { get; set; }
        public Boolean weekly_recur_wednesday { get; set; }
        public Boolean weekly_recur_thursday { get; set; }
        public Boolean weekly_recur_friday { get; set; }
        public Boolean weekly_recur_saturday { get; set; }
        public string weekly_number_of_occurrences { get; set; }
        public Boolean monthly_recur_day_of_every_month { get; set; }
        public int? monthly_recur_day_of_month { get; set; }
        public int? monthly_recur_every_number_of_months { get; set; }
        public string monthly_recur_freq_day_of_month { get; set; }
        public int? monthly_recur_frequency_day_of_week { get; set; }
        public int? monthly_recur_day_of_week { get; set; }
        public int? monthly_recur_dow_every_number_of_months { get; set; }
        public string monthly_number_of_occurrences { get; set; }
        public Boolean yearly_recur_every_day_of_month { get; set; }
        public int? yearly_recur_month { get; set; }
        public int? yearly_recur_day_of_month { get; set; }
        public Boolean yearly_recur_freq_day_of_month { get; set; }
        public int? yearly_recur_frequency_day_of_week { get; set; }
        public int? yearly_recur_day_of_week { get; set; }
        public int? yearly_recur_month_of_year { get; set; }
        public string number_of_yearly_occurrences { get; set; }
        public string comments { get; set; }
    }

    public class npc_sp_pmq_Update_Blackout_details_Result { }

    public class npc_sp_pmq_Delete_Blackout_details_Result { }
    #endregion

    #region Contract Group Priority

    public class npc_sp_pmq_getque_priority_lst_result
    {
        public int id { get; set; }
        public int group_id { get; set; }
        public string contract_group { get; set; }
        public int priority_id { get; set; }
        public string priority { get; set; }
        public string Frequency { get; set; }
        public int Days_Due { get; set; }
        public string Review_Manager { get; set; }
        public int Procesing_Time { get; set; }
    }

    public class npc_sp_pmq_getfiltered_CGpriority_lst_result
    {
        public int id { get; set; }
        public int group_id { get; set; }
        public string contract_group { get; set; }
        public int priority_id { get; set; }
        public string priority { get; set; }
        public string Frequency { get; set; }
        public int Days_Due { get; set; }
        public string Review_Manager { get; set; }
        public int Procesing_Time { get; set; }
    }

    public class npc_sp_pmq_CG_priority_Status_result
    {
        public string priority_code { get; set; }
    }

    public class npc_sp_pmq_upd_contractgroup_priority_result { }
    #endregion

    #region Route Approval
    public class npc_sp_par_get_contract_summary_det_Result
    {
        public string ApprovalStatus { get; set; }
        public string Brief { get; set; }
        public string Contract { get; set; }
        public string ContractGroupDesc { get; set; }
        public decimal? CurrentPayment { get; set; }
        public string Participant { get; set; }
        public decimal? Participations { get; set; }
        public decimal? Ultimates { get; set; }
        public string activity_id { get; set; }
        public string amt_exeed_ind { get; set; }
        public string bold_ind { get; set; }
        public int contract_id { get; set; }
        public int? day_id { get; set; }
        public string day_id_frmt { get; set; }
        public string group_id { get; set; }
        public string initial_status_cd { get; set; }
        public string reason_type_cd { get; set; }
        public string rework_comment { get; set; }
        public int? route_control_id { get; set; }
        public int? route_id { get; set; }
        public string due_date { get; set; }
        public string Payees { get; set; }

        public string asr_hpc_pass_fail_txt { get; set; }
        public string asr_rule9_cycle_percentage_max { get; set; }
        public string asr_email_file_name { get; set; }
        public string asr_pass_fail { get; set; }

    }
    public class npc_sp_par_get_stmt_details_Result
    {
        public int? stmt_id { get; set; }
        public string full_stmt_nbr { get; set; }
        public string stmt_desc { get; set; }
        public int? contract_id { get; set; }
        public string contract_group_id { get; set; }
        public int? day_id { get; set; }
        public int? product_id { get; set; }
        public string product_Title { get; set; }
        public decimal? CurrentParticipation { get; set; }
        public decimal? ITD_Participation { get; set; }
        public decimal? amount { get; set; }
        public int? stmtcount { get; set; }
    }
    public class npc_sp_par_updque_route_status_Result { }
    public class npc_sp_par_updque_conroute_approve_Result { }
    public class npc_sp_par_updque_conroute_rework_Result { }
    public class npc_sp_par_updque_conroute_approve_ult_Result { }
    #endregion

    #region Print E-statements
    public class npc_sp_par_getrep_docwks_list_Result { }

    public class npc_sp_par_upd_esd_del_req_doc_Result { }

    public class npc_sp_par_get_esd_del_doc_exists_Result { }

    public class npc_sp_par_get_stmt_delivery_type_Result { }

    public class npc_sp_par_esd_file_info_ins_Result { }

    public class npc_sp_par_get_contract_group_package_details_Result { }
    #endregion   

    #region Payment Jobs
    public class npc_sp_pmq_get_Pymt_Job_Scrn_lst
    {
        public string Submitted { get; set; }
        public string Completed { get; set; }
        public string Status { get; set; }
    }
    #endregion
}
