using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getcont_header_Result
    {
        public string contract_group_desc { get; set; }
        public string oblig_nbr { get; set; }
        public string participant_nm { get; set; }
        public string part_job_categ_desc { get; set; }
        public Nullable<int> first_stmt_dt { get; set; }
        public Nullable<int> part_nm { get; set; }
        public Nullable<int> deal_desc { get; set; }
        public Nullable<int> responsible_dept_desc { get; set; }
        public int part_dept_cd { get; set; }
        public string created_dt { get; set; }
        public bool OTS_ind { get; set; }
        public string contract_nbr { get; set; }
        public Nullable<bool> ToTransmit { get; set; }
        public string contract_type { get; set; }
        public Nullable<int> nbr_of_breakevens { get; set; }
        public string eff_dt { get; set; }
        public int participant_stk_role_id { get; set; }
        public string exhibit_type { get; set; }
        public string conversion_period_ending { get; set; }
        public string paris_conversion_date { get; set; }
        public string stmt_desc { get; set; }
        public string property_title_override { get; set; }
        public string exhibit_stmt_desc { get; set; }
        public string obligation_exist_ind { get; set; }
        public string multi_product_ind { get; set; }
        public string part_group_type_desc { get; set; }        
    }
}
