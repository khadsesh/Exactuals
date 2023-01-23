using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getsec_wintab_Result
    {
        public int child_id { get; set; }
        public string window_tag { get; set; }
        public string window_desc { get; set; }
    }
}
