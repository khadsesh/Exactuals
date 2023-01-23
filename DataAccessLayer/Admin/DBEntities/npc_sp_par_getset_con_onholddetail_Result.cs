using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_con_onholddetail_Result
    {
        public string hold_type { get; set; }
        public string stk_name { get; set; }
        public Nullable<int> stk_id { get; set; }
        public Nullable<int> stk_role_id { get; set; }
        public Nullable<int> address_id { get; set; }
        public string group_desc { get; set; }
        public string contract_nbr { get; set; }
        public Nullable<int> contract_id { get; set; }
        public Nullable<int> payee_id { get; set; }
        public Nullable<decimal> conversion_amt { get; set; }
        public string period_end_dt { get; set; }
        public int hold_reason_cd { get; set; }
        public string hold_comments { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string payee_name { get; set; }
        public string hold_reason_desc { get; set; }
        public string address_on_hold { get; set; }
        public Nullable<int> hold_id { get; set; }
    }
}
