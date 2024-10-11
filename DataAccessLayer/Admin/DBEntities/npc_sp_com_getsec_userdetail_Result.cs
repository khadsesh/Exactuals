namespace DataAccessLayer.Admin.DBEntities
{
    using System;

    public class npc_sp_com_getsec_userdetail_Result
    {
        public string system_userid { get; set; }
        public string fname { get; set; }
        public string mname { get; set; }
        public string lname { get; set; }
        public string termination_dt { get; set; }
        public string email { get; set; }
        public string phone { get; set; }
        public Nullable<decimal> user_billing_per_hour { get; set; }
        public string common_cd { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public Nullable<decimal> min_daily_hours { get; set; }
        public Nullable<int> system_cd { get; set; }
        public Nullable<int> job_title_cd { get; set; }
        public decimal approval_limit_amt { get; set; }
        public string backup_userid { get; set; }
        public string backup_username { get; set; }
        public string supervisor_id { get; set; }
        public string supervisor_username { get; set; }
        public Nullable<int> skill_level_cd { get; set; }
        public string sso_id { get; set; }
        public Nullable<bool> authorized_signee_ind { get; set; }
        public string letter_title_1 { get; set; }
        public string letter_title_2 { get; set; }
        public string signature_file_nm { get; set; }
        public Nullable<bool> default_signee_ind { get; set; }
        public string domain_name { get; set; }
        public int? domain_id { get; set; }
    }
}
