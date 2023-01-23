namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_par_validate_dayid_Result { public int? No_column_name1 { get; set; } }

    public class npc_sp_par_payee_email_Result
    {
        public int default_ind { get; set; }
        public int stk_role_id { get; set; }
        public int stk_role_cd { get; set; }
        public int email_id { get; set; }
        public string email_addr { get; set; }
        public string emailtype { get; set; }
    }

    public class npc_sp_com_getset_currentuser_Result
    {
        public string dept_desc { get; set; }
        public string job_title { get; set; }
        public string curr_user { get; set; }
        public string cur_user_name { get; set; }
        public string lname { get; set; }
        public string fname { get; set; }
        public string mname { get; set; }
    }

    public class npc_sp_par_get_payee_package_details_Result
    {
        public int? esd_delivery_request_id { get; set; }
        public string payee_id { get; set; }
        public string PayeeName { get; set; }
        public string finalPackageFileName { get; set; }
    }

    public class npc_sp_com_log_BatchProcessError_Result { }

    public class npc_sp_res_getset_prodcontractguild_user_Result
    {
        public string dept_desc { get; set; }
        public string job_title { get; set; }
        public string curr_user { get; set; }
        public string cur_user_name { get; set; }
        public string lname { get; set; }
        public string fname { get; set; }
        public string mname { get; set; }
    }

    public class npc_sp_res_getTV_getproductid_Result
    {
        public string product_id { get; set; }
        public string product_title { get; set; }
    }

    public class npc_sp_res_chk_screen_access_Result
    {
        public char No_column_name1 { get; set; }
    }

    public class npc_sp_res_getset_prodchecklowestlevel_Result
    {
        public string lowest_level_ind { get; set; }
    }
    public class npc_sp_res_getflyoff_tempterrlst_Result
    {
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string ID { get; set; }
        public string ID2 { get; set; }
        public string lang_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_nm { get; set; }
        public int level_no { get; set; }
        public string root_terr { get; set; }
        public string terr_Template_id { get; set; }
    }
}