namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getesd_delivery_payee_list_Result
    {
        public int? tran_id { get; set; }
        public string oblig { get; set; }
        public int? esd_delivery_request_id { get; set; }
        public int? group_id { get; set; }
        public int? payee_id { get; set; }
        public int? stmt_id { get; set; }
        public string contact_name { get; set; }
        public string contact_type { get; set; }
        public string payee_nm { get; set; }
        public string contract_group_desc { get; set; }
        public string sname { get; set; }
        public int? dayid { get; set; }
        public string day_id { get; set; }
        public string due_dt { get; set; }
        public string email_dt { get; set; }
        public string pymt_dt { get; set; }
        public decimal? total_amount_due { get; set; }
        public string pymt_status { get; set; }
        public string email_status { get; set; }
        public int? email_status_cd { get; set; }
        public string pr_trans_type { get; set; }
        public int? multi_product_ind { get; set; }
        public string Delivery_Method { get; set; }
        public int? payee_stk_role_id { get; set; }
    }

    public class npc_sp_par_get_pymt_status_con_type_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
    }

    public class npc_sp_par_get_contract_payee_Result
    {
        public int payee_id { get; set; }
        public string payee_nm { get; set; }
    }    

    public class npc_sp_par_getesd_delivery_contact_list_Result
    {
        public int? esd_delivery_request_id { get; set; }
        public string oblig { get; set; }
        public int? payee_id { get; set; }
        public string system_code_desc { get; set; }
        public string contact_name { get; set; }
        public string email_to_address { get; set; }
        public string EmailStatusCode { get; set; }
        public string comments { get; set; }
        public string common_cd { get; set; }
        public string Distribution_System { get; set; }
        public string Vendor_Empl { get; set; }
        public string CheckNumber { get; set; }
        public string esd_cancel_comment { get; set; }
        public string CheckDate { get; set; }
    }

    public class npc_sp_par_setesd_pymt_Comments_Result { }

    public class npc_sp_par_setesd_pymt_ResetEmailStatus_Result { }

    public class npc_sp_par_pymt_UpdateEmailDate_Result { }

    public class npc_sp_par_setesd_pymt_CancelEmailStatus_Result { }

    public class npc_sp_par_pymt_create_ap_Result { }
}