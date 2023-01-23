namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getstmt_convlist_Result
    {
        public int? stmt_id { get; set; }
        public string stmt_item_cd { get; set; }
        public int? row_nbr { get; set; }
        public string label { get; set; }
        public string row_label { get; set; }
        public string conv_source_cd { get; set; }
        public decimal? source_amt { get; set; }
        public decimal? itd_amt { get; set; }
        public decimal? control_amt { get; set; }
        public decimal? diff { get; set; }
        public int? row_seq_nbr { get; set; }
        public int? column_nbr { get; set; }
    }

    public class npc_sp_par_getstmt_convdetail_Result
    {
        public decimal? itd_amt { get; set; }
        public decimal? conv_source_amt { get; set; }
        public int? No_column_name1 { get; set; }
        public int? stmt_id { get; set; }
        public string No_column_name2 { get; set; }
        public string item_cd { get; set; }
        public decimal? control_amt { get; set; }
        public string conv_source_cd { get; set; }
        public int? No_column_name3 { get; set; }
        public int? row_nbr { get; set; }
        
    }

    public class npc_sp_par_updstmt_convdetail_Result
    {
        public string itd_amt { get; set; }
        public string conv_source_amt { get; set; }
        public string No_column_name1 { get; set; }
        public string No_column_name2 { get; set; }
        public string control_amt { get; set; }
        public string conv_source_cd { get; set; }
        public string No_column_name3 { get; set; }
    }

    public class npc_sp_par_getstmt_convdatedetail_Result
    {
        public string process_ind { get; set; }
        public string period_ending { get; set; }
        public string conversion_date { get; set; }
        public string breakeven_date { get; set; }
        public int? conv_stmt_nbr { get; set; }
    }

    public class npc_sp_par_updstmt_convdatedetail_Result
    {

    }

    public class npc_sp_par_getstmt_convNPBEdetail_Result
    {
        public string stmt_id { get; set; }
        public double? breakeven_grspart_amt { get; set; }
        public double? brk_acct_gross_amt { get; set; }
        public string breakeven_date { get; set; }

    }

    public class npc_sp_par_updstmt_convNPBEdetail_Result
    {

    }


    public class npc_sp_par_getstmt_convintdetail_Result
    {
        public int version_id { get; set; }
        public decimal? No_column_name1 { get; set; }
        public bool include_grosspart_ind { get; set; }
        public decimal? Intbf_Part_adm_fee { get; set; }
        public bool include_grosspartfee_ind { get; set; }
        public decimal? No_column_name2 { get; set; }
        public bool include_dircost_ind { get; set; }
        public decimal? Intbf_Direct_Cost_Fee_amt { get; set; }
        public bool include_dircostfee_ind { get; set; }
        public decimal? Intbf_termdeal_amt { get; set; }
        public bool include_termdeal_ind { get; set; }
        public decimal? Intbf_termdeal_fee_amt { get; set; }
        public bool include_termdealfee_ind { get; set; }
        public decimal? Intbf_Recouped_principal { get; set; }
        public decimal? Intbf_Unrecouped_principal { get; set; }
        public decimal? Intbf_Recouped_Interest { get; set; }
        public decimal? Intbf_Unrecouped_Interest { get; set; }
        public decimal? No_column_name3 { get; set; }
        public string interest_asof_dt { get; set; }
    }

    public class npc_sp_par_updstmt_convintdetail_Result
    { }

    public class npc_sp_par_getstmt_convsrcdetail_Result
    {
        public string conv_source_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
    }

    public class npc_sp_par_updstmt_convsrcdetail_Result { }

    public class npc_sp_par_getstmt_convsrclist_Result
    {
        public int stmt_id { get; set; }
        public string item_cd { get; set; }
        public string conv_source_cd { get; set; }
    }

}
