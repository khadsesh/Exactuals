using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getprd_RelStk_Result
    {
        public int stk_role_id { get; set; }
        public string stk_name { get; set; }
        public string relation { get; set; }
        public string module { get; set; }
        public string payee_type { get; set; }
        public int sort { get; set; }
    }
}
