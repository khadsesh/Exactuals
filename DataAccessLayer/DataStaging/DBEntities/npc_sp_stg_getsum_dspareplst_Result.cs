namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getsum_dspareplst_Result
    {
        public int row_id { get; set; }
        public string section_label { get; set; }
        public string row_label { get; set; }
        public decimal dollar_amt { get; set; }
        public int unit_amt { get; set; }
        public int uline_ind { get; set; }
    }
}