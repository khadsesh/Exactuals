namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getset_constmtordrlst_Result
    {
        public string oblig_nbr { get; set; }
        public string No_column_name1 { get; set; }
        public int process_seq_nbr { get; set; }
        public string part_desc { get; set; }
        public string stmt_desc { get; set; }
        public int contract_id_1 { get; set; }
        public int stmt_id { get; set; }
        public int? contract_id_2 { get; set; }
        public string net_Gross_ind { get; set; }
        public string break_type_ind { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_getset_constmtordrdetail_Result
    {
        public string oblig_nbr { get; set; }
        public string contract_group_desc { get; set; }
        public int process_seq_nbr { get; set; }
        public string part_desc { get; set; }
        public string stmt_desc { get; set; }
        public int group_id { get; set; }
        public int stmt_id { get; set; }
        public int contract_id { get; set; }
        public string net_Gross_ind { get; set; }
        public string break_type_ind { get; set; }
        public string system_code_desc { get; set; }
    }

    public class npc_sp_par_updset_constmtordrseq_Result { }

    public class npc_sp_par_updset_constmtordrdetail_Result { }
}