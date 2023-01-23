namespace DataAccessLayer.Residuals.DBEntities
{
    public class npc_sp_res_getTV_ManAllocLst_Result
    {
        public int source_product_id { get; set; }
        public string product_title { get; set; }
        public string lvl { get; set; }
        public string source_selection_id { get; set; }
    }

    public class npc_sp_res_getTV_ManAllocDetl_Result
    {
        public int source_product_id { get; set; }
        public string product_title_1 { get; set; }
        public int? source_selection_id { get; set; }
        public int episode_product_id { get; set; }
        public string product_title_2 { get; set; }
        public decimal? No_Column_Name1 { get; set; }
    }

    public class npc_sp_res_updTV_ManAllocDetl_Result { }
}