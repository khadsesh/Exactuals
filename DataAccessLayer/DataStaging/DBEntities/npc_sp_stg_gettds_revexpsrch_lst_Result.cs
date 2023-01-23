namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_gettds_revexpsrch_lst_Result
    {        
        public int temp_revenue_id { get; set; }
        public int product_id { get; set; }
        public string product_title { get; set; }
        public string selection_id { get; set; }
        public string selection_title { get; set; }
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public string gl_desc { get; set; }
        public string tol_ind { get; set; }
        public string terr_cd { get; set; }
        public string terr_nm { get; set; }
        public string mfm_cd { get; set; }
        public string r2m_cd { get; set; }
        public string prod_alloc_ind { get; set; }
        public string terr_alloc_ind { get; set; }
        public string sel_alloc_ind { get; set; }
        public string prop_alloc_ind { get; set; }
        public string qty_type_cd { get; set; }
        public string qty_type_desc { get; set; }
        public decimal dollar_amt { get; set; }
        public decimal unit_amt { get; set; }
        public string license_source_cd { get; set; }
        public string license_cd { get; set; }
        public string contract_source_cd { get; set; }
        public string contract_cd { get; set; }
        public int source_schedule_id { get; set; }
        public string categ_alloc_ind { get; set; }
        public int pit1800_id { get; set; }
    }
}
