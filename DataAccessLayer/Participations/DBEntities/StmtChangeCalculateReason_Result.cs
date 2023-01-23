namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getstmt_changecalcrsn_stmtlst_Result
    {
        public int stmt_id { get; set; }
        public string period_end { get; set; }
        public int? seq_nbr { get; set; }
        public bool update_ind { get; set; }
        public string statement { get; set; }
        public string net_Gross_ind { get; set; }
        public string part_desc { get; set; }
        public string prev_calc { get; set; }
        public string calc_rsn { get; set; }
        public string stmt_freq { get; set; }
    }
    public class npc_sp_par_updstmt_changecalcrsn_Result
    {
    }

    public class npc_sp_par_validate_group_for_roll_back_Result
    {
        public int? status { get; set; }
        public string message { get; set; }
    }

    public class npc_sp_par_roll_back_contract_group_Result
    {

    }
}
