using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_con_onhold_release_hdr_Result
    {
        public string hold_type { get; set; }
        public string stk_name { get; set; }
        public string group_desc { get; set; }
        public string contract_nbr { get; set; }
        public string participant { get; set; }
        public string payee { get; set; }
        public string period_end_date { get; set; }

    }
}
