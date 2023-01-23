using System;
namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getque_routelst_Result
    {
        public string contract_nbr { get; set; }
        public string group_desc { get; set; }
        public string participant { get; set; }
        public string part_group_type_desc { get; set; }
        public string financial_status { get; set; }
        public char priority { get; set; }
        public char litigation { get; set; }
        public char audit { get; set; }
        public string period { get; set; }
        public string due_dt { get; set; }
        public string grace_period { get; set; }
        public string status { get; set; }
        public string assigend_user { get; set; }
        public string activity_comment { get; set; }
        public string approver_level { get; set; }
        public Boolean done_ind { get; set; }
        public Boolean rework_ind { get; set; }
        public Boolean approve_ind { get; set; }
        public string route_type { get; set; }
        public string process_window_name { get; set; }
        public Boolean popup_ind { get; set; }
        public int? group_id { get; set; }
        public int? contract_id { get; set; }
        public int? route_activity_id { get; set; }
        public int? route_id { get; set; }
        public int? seq_nbr { get; set; }
        public string color_ind { get; set; }
        public int? route_control_id { get; set; }
        public int? sort_ind { get; set; }
        public int? sort_prior_ind { get; set; }
        public Boolean prior_flag { get; set; }
        public string route_desc { get; set; }
        public Boolean bold_ind { get; set; }
        public Boolean hold_ind { get; set; }
        public Boolean pymt_summary_exist_ind { get; set; }
        public string pymt_summary_file { get; set; }
        public string FutColor { get; set; }
        public Boolean current_activity_ind { get; set; }
        public string SummStmtRpt_Ind { get; set; }
        public string email_file_name { get; set; }
    }

    public class npc_sp_par_updstmt_incoming_rework_Result { }

    public class npc_sp_par_updque_con_reroute_Result { }

    public class npc_sp_par_updque_reroute_setup_Result { }

    public class npc_sp_par_updque_conroute_done_Result { }

    public class npc_sp_par_updque_batreq_submit_Result { }

    public class npc_sp_par_updstmt_incoming_status_Result { }

    public class npc_sp_par_getque_stmtlst_Result
    {
        public int? contract_id { get; set; }
        public int? day_id { get; set; }
        public int? process_seq_nbr { get; set; }
        public int? stmt_id { get; set; }
        public int? Nvalue { get; set; }
        public Boolean breakeven_ind { get; set; }
        public Boolean stmt_file_ind { get; set; }
        public string stmt_desc { get; set; }
        public string net_gross_ind { get; set; }
        public string excel_file { get; set; }
        public Boolean bold_ind { get; set; }

        public decimal ITDAmount { get; set; }
        public string Ultimate { get; set; }
        public string color_ind { get; set; }

        public decimal? contract_payable_amount { get; set; }
        public int? new_file_format { get; set; }
        public string first_break_ind { get; set; }
        public string first_payment_ind { get; set; }
        public string first_statement_ind { get; set; }
        public string first_conversion_ind { get; set; }
        public string priority_ind { get; set; }
        public string litigation_ind { get; set; }
        public string audit_ind { get; set; }
        public decimal? itd_partcipation_amount { get; set; }
        public decimal? itd_ultimate_amount { get; set; }
    }

    public class npc_sp_par_updque_conroute_apply_Result { }

    public class npc_sp_par_get_hist_pymt_check_details_Result
    {
        public string curr_act_freq { get; set; }
        public decimal? total_pymt_sum { get; set; }
        public int? mo_in_hist { get; set; }
        public decimal? eq_monthly_pymt { get; set; }
        public int? mo_since_pymt { get; set; }
        public decimal? cycle_average { get; set; }
        public decimal? pct_tolerance { get; set; }
        public decimal? dollar_tolerance { get; set; }
        public decimal? curr_pymt { get; set; }
        public string pct_pass_fail { get; set; }
        public decimal? min_pymt_fail_override_amt { get; set; }
        public string highest_hist_pymt_period_end { get; set; }
        public string min_pymt_override_pass_fail { get; set; }
        public decimal? highest_pymt_in_hist { get; set; }
        public string pymt_less_than_highest_pass_fail { get; set; }
        public string hist_pymt_check_pass_fail { get; set; }
    }
}