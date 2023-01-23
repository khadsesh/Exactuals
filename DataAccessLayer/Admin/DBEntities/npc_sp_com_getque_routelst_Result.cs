using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getque_routelst_Result
    {
        public int route_id { get; set; }
        public string route_desc { get; set; }
        public string dept_desc { get; set; }
        public string route_type { get; set; }
        public string skill_desc { get; set; }
        public string review_by { get; set; }
        public int major_sort { get; set; }
    }
}
