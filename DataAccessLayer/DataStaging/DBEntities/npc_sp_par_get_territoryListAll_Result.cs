
namespace DataAccessLayer.DataStaging.DBEntities
{
    using System;
    using System.ComponentModel.DataAnnotations.Schema;

    public class npc_sp_par_get_territoryListAll_Result
    {
        public string ID { get; set; }
        public string ID2 { get; set; }
        public string short_nm { get; set; }
        public string lang_cd { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_nm { get; set; }
        public int level_no { get; set; }
        public string root_terr { get; set; }
        public int terr_Template_id { get; set; }        
        public Nullable<int> No_column_name1 { get; set; }
    }
}