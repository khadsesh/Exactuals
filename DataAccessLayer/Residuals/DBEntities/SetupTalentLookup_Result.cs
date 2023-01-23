using System;

namespace DataAccessLayer.Residuals.DBEntities
{

    #region Pymt Holds
    public class npc_sp_res_gettal_lookup_pymthld_lsthdr_Result
    {
        public int? stk_id { get; set; }
        public string stk_name { get; set; }
        public string tax_type { get; set; }
        public string taxid { get; set; }
        public string No_column_name1 { get; set; }
    }

    public class npc_sp_res_gettal_lookup_pymthld_lst_Result
    {
        public int? related_stk_id { get; set; }
        public string loan_out_benef { get; set; }
        public int? No_column_name1 { get; set; }
        public string hold_payment { get; set; }
        public string Corporation { get; set; }
        public string Beneficiary { get; set; }
        public int? emp_id { get; set; }
        public string Company { get; set; }
        public int? cast_list { get; set; }
        public string Payments_held { get; set; }
        public Boolean? color_ind { get; set; }
    }
    #endregion

    #region Product List
    public class npc_sp_res_gettal_lookup_prod_talent_lst_Result
    {
        public int? product_id { get; set; }
        public string era_product_Type_cd { get; set; }
        public string product_title { get; set; }
        public string relation { get; set; }
        public string Payee_type { get; set; }
        public string picnbr { get; set; }
        public string rssprodno { get; set; }
        public string rsstitleid { get; set; }
    }

    public class npc_sp_res_updtal_lookup_payeedetailadd_net_Result
    {
        public string product_title { get; set; }
        public string sname { get; set; }
        public string error_status { get; set; }
    }

    public class npc_sp_res_gettal_payeelst_lookup_sel_Result
    {
        public string talent_name { get; set; }
        public Decimal? alloc_pct { get; set; }
        public string pct_different_ind { get; set; }
    }

    public class npc_sp_res_updtal_lookup_payeedetail_net_Result
    {
        public string product_title { get; set; }
        public string error_status { get; set; }
    }

    public class npc_sp_res_gettalent_payeelst_Result
    {
        public string full_name { get; set; }
        public int? taxid { get; set; }
        public string payee_str { get; set; }
        public int? stk_role_id { get; set; }
        public int? payee_id { get; set; }
    }
    #endregion
}