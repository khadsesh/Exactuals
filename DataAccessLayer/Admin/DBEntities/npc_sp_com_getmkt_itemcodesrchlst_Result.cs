using System;


namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getmkt_itemcodesrchlst_Result
    {
        public string item_cd { get; set; }
        public string item_desc { get; set; }
        public string root_item { get; set; }
        public int level_no { get; set; }
        public string GLIND { get; set; }
        public string hierarchy { get; set; }
        public Nullable<int> stmt_section_cd { get; set; }
        public Nullable<int> section_operator { get; set; }
        public string stmt_item_cd { get; set; }
        public string stmt_item_desc { get; set; }
        public int? stmt_id { get; set; }
        public string version_id { get; set; }
      
    }
}