using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_conpayeelst_Result
    {
        public int payee_id { get; set; }
        public string Payee { get; set; }
        public int participant_id { get; set; }
        public int payee_stk_role_id { get; set; }
        public string Participant { get; set; }
    }
}
