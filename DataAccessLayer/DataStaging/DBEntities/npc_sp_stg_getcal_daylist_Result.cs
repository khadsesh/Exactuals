namespace DataAccessLayer.DataStaging.DBEntities
{
    public class npc_sp_stg_getcal_daylist_Result
    {
        public int day_id { get; set; }
        public string day_desc { get; set; }
        public string dayid { get; set; }
        public int? paris_day_id { get; set; }
        public string paris_desc { get; set; }
    }
}