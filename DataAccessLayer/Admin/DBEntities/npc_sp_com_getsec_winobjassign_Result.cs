using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getsec_winobjassign_Result
    {
        public int window_id { get; set; }
        public string window_desc { get; set; }
        public string status { get; set; }
    }
}
