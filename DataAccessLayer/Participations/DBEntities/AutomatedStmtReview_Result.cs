using BusinessModelEntities.BaseEntities;
using Infrastructure.Security;
using System;
using System.Configuration;
using System.Data.Entity;
using System.Data.SqlClient;


namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_asr_get_all_asr_rules_result
    {
        public int rule_id { get; set; }
        public int? parent_rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
        public bool rule_included_ind { get; set; }
        public string rule_value { get; set; }
        public bool rule_value_required_ind { get; set; }
        public int? rule_value_type_cd { get; set; }
        public string rule_value_type_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_get_asr_rule_result
    {
        public int rule_id { get; set; }
        public int? parent_rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
        public bool rule_included_ind { get; set; }
        public string rule_value { get; set; }
        public bool rule_value_required_ind { get; set; }
        public int? rule_value_type_cd { get; set; }
        public string rule_value_type_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_asr_updset_asr_rule_result
    {

    }

    public class npc_sp_par_asr_get_all_asr_rule_exception_result
    {
        public int rule_exception_id { get; set; }
        public int group_id { get; set; }
        public bool contract_group_included_ind { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public int? participant_id { get; set; }
        public bool participant_included_ind { get; set; }
        public string participant_name { get; set; }
        public int rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_asr_get_asr_rule_exception_result
    {
        public int rule_exception_id { get; set; }
        public int group_id { get; set; }
        public bool contract_group_included_ind { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public int? participant_id { get; set; }
        public bool participant_included_ind { get; set; }
        public string participant_name { get; set; }
        public int rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_asr_updset_asr_rule_exception_result
    {

    }

    public class npc_sp_par_asr_get_asr_rule_exception_historical_Result
    {
        public int rule_exception_id { get; set; }
        public int group_id { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public int? participant_id { get; set; }
        public string participant_name { get; set; }
        public int rule_id { get; set; }
        public string rule_number { get; set; }
        public string rule_desc { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_asr_get_all_asr_con_group_exclusion_Result
    {
        public int? exclusion_id { get; set; }
        public int group_id { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public bool? asr_ind { get; set; }
        public string exclusion_period_from { get; set; }
        public string exclusion_period_to { get; set; }
        public string comments { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_get_asr_con_group_exclusion_Result
    {
        public int? exclusion_id { get; set; }
        public int group_id { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public bool? asr_ind { get; set; }
        public string exclusion_period_from { get; set; }
        public string exclusion_period_to { get; set; }
        public string comments { get; set; }
        public int? participant_exclusion_id { get; set; }
        public int? participant_id { get; set; }
        public string participant_name { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }

    public class npc_sp_par_asr_updset_asr_con_group_exclusion_Result
    {
    }

    public class npc_sp_par_get_asr_job_list_Result
    {
        public int? job_id { get; set; }
        public string email_file_name { get; set; }
        public bool? asr_ind { get; set; }
        public int? group_id { get; set; }
        public string contract_group { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_number { get; set; }
        public string participant_name { get; set; }
        public int? day_id { get; set; }
        public string period_end { get; set; }
        public string due_date { get; set; }
        public int? processing_status_cd { get; set; }
        public string processing_status { get; set; }
        public string failed_rules { get; set; }
        public string contract_group_status { get; set; }
        public string assigned_to { get; set; }
        public string payee_name { get; set; }
        public string presentation_stmt { get; set; }
        public string payment_method { get; set; }
        public decimal? auto_pymt_amt { get; set; }
        public decimal? stmt_calculated_amt { get; set; }

        public string stmt_excel_file_name { get; set; }

        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
