using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getgl_dblocdetail_Result
    {
        public string db_location_cd { get; set; }
        public string db_location_desc { get; set; }
        public string table_name { get; set; }
        public string column_name { get; set; }
        public string uom_cd { get; set; }
        public int No_column_name1 { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
