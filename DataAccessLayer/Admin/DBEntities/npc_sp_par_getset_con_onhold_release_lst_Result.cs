using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_con_onhold_release_lst_Result
    {
        public int? child_hold_id { get; set; }
        public int? day_id { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_nbr { get; set; }
        public string participant { get; set; }
        public string Payee_name { get; set; }
        public string period_end { get; set; }
        public decimal? amount_on_hold { get; set; }
        public string in_FCA_ind { get; set; }

    }
}
