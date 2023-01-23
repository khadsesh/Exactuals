namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getstmt_incoming_contlist_Result
    {
        public int? contract_id { get; set; }
        public string group_type { get; set; }
        public string contract_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_desc { get; set; }
        public string issuer { get; set; }
        public string participant { get; set; }
        public string financial_status_cd { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_par_getstmt_incoming_contdetail_Result
    {
        public string contract_group_desc { get; set; }
        public string contract_desc { get; set; }
        public int? part_group_type_cd { get; set; }
        public string issuer { get; set; }
        public int? issuer_stk_role_id { get; set; }
        public string product_title { get; set; }
        public int? product_id { get; set; }
        public int? part_dept_cd { get; set; }
        public int? group_id { get; set; }
        public string abstract_url { get; set; }
        public double? share_pct { get; set; }
        public string analyst_userid { get; set; }
        public string reviewer_userid { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public int? financial_status_cd { get; set; }
        public string first_pymt_dt { get; set; }
        public int? stmt_freq_cd { get; set; }
        public int? days_before_penalty { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string contract_nbr { get; set; }
        public string financial_status_desc { get; set; }
        public string participant { get; set; }
        public int? participant_stk_role_id { get; set; }
        public string full_contract_desc { get; set; }
    }

    public class npc_sp_par_updstmt_incoming_contdetail_Result { }

    public class npc_sp_par_getstmt_incoming_pymtlist_Result
    {
        public string contract_id { get; set; }
        public string day_id { get; set; }
        public string group_type { get; set; }
        public string contract_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_desc { get; set; }
        public string issuer { get; set; }
        public string participant { get; set; }
        public string period_end { get; set; }
        public string received_dt { get; set; }
        public string pymt_amt { get; set; }
        public string pymt_delivery { get; set; }
        public string check_nbr { get; set; }
        public bool credit_ind { get; set; }
        public string processed_by { get; set; }
        public string processed_dt { get; set; }
        public string approved_by { get; set; }
        public string approved_dt { get; set; }
        public string group_type_desc { get; set; }
    }

    public class npc_sp_par_getstmt_incoming_pymtdetail_Result
    {
        public string No_column_name1 { get; set; }
        public decimal No_column_name2 { get; set; }
        public string No_column_name3 { get; set; }
        public string No_column_name4 { get; set; }
        public string No_column_name5 { get; set; }
        public bool No_column_name6 { get; set; }
        public string No_column_name7 { get; set; }
        public string No_column_name8 { get; set; }
        public string No_column_name9 { get; set; }
        public string No_column_name10 { get; set; }
        public string No_column_name11 { get; set; }
        public string No_column_name12 { get; set; }
    }

    public class npc_sp_par_updstmt_incoming_pymtdetail_Result { }

    public class npc_sp_par_getstmt_incoming_freqlist_Result
    {
        public int? contract_id { get; set; }
        public string day_id { get; set; }
        public string stmt_freq_cd { get; set; }
        public string freq_desc { get; set; }
        public string period_end { get; set; }
    }

    public class npc_sp_par_getstmt_incoming_freqdetail_Result
    {
        public int stmt_freq_cd { get; set; }
        public string period_end { get; set; }
        public string begin_ind { get; set; }
        public string created_by { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_par_updstmt_incoming_freqdetail_Result { }
}