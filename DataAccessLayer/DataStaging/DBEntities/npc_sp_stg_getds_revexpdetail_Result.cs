using System;

namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getds_revexpdetail_Result
    {
        public int revenue_id { get; set; }
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string label_cd { get; set; }
        public string label_desc { get; set; }
        public Nullable<int> pit1800_id { get; set; }
        public Nullable<int> sgenno { get; set; }
        public string sysnumid { get; set; }
        public string sysprod { get; set; }
        public string updnbr { get; set; }
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public string gl_desc { get; set; }
        public string terr_cd { get; set; }
        public string terr_type_Cd { get; set; }
        public string terr_nm { get; set; }
        public string contract_source_Cd { get; set; }
        public string contract_cd { get; set; }
        public string contract_desc { get; set; }
        public string license_source_Cd { get; set; }
        public string license_cd { get; set; }
        public string license_name { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_cd { get; set; }
        public string data_origin_desc { get; set; }
        public string distribution_channel { get; set; }
        public string mfm_Cd { get; set; }
        public string r2m_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string frequency_cd { get; set; }
        public string day_id { get; set; }
        public string orig_cal_source_cd { get; set; }
        public Nullable<int> orig_day_id { get; set; }
        public string common_cd_1 { get; set; }
        public string common_Cd_2 { get; set; }
        public decimal dollar_amt { get; set; }
        public decimal adj_dollar_amt { get; set; }
        public decimal unit_dollar_amt { get; set; }
        public decimal unit_adj_dollar_amt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}