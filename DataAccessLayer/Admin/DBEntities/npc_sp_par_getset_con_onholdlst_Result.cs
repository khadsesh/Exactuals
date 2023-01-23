using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_con_onholdlst_Result
    {
        public Nullable<int> parent_hold_id { get; set; }
        public Nullable<int> child_hold_id { get; set; }
        public string hold_type { get; set; }
        public Nullable<int> day_id { get; set; }
        public Nullable<int> stk_id { get; set; }
        public Nullable<int> group_id { get; set; }
        public Nullable<int> contract_id { get; set; }
        public Nullable<int> payee_id { get; set; }
        public Nullable<int> addr_id { get; set; }
        public Nullable<int> major_sort { get; set; }
        public string enable_selection { get; set; }
        public Nullable<int> place_holder1 { get; set; }
        public Nullable<int> place_holder2 { get; set; }
        public Nullable<int> place_holder3 { get; set; }
        public Nullable<int> place_holder4 { get; set; }
        public Nullable<int> place_holder5 { get; set; }
        public Nullable<int> place_holder6 { get; set; }
        public Nullable<int> place_holder7 { get; set; }
        public Nullable<int> place_holder8 { get; set; }
        public Nullable<int> place_holder9 { get; set; }
        public Nullable<int> place_holder10 { get; set; }
        public Nullable<int> include_ind { get; set; }
        public string contract_group_desc { get; set; }
        public string contract_nbr { get; set; }
        public string participant { get; set; }
        public string Payee_name { get; set; }
        public string period_end { get; set; }
        public string hold_type_desc { get; set; }
        public string active_ind { get; set; }
        public Nullable<decimal> amount_on_hold { get; set; }
        public string address_on_hold { get; set; }
        public string route_status { get; set; }
        public string stmt_type { get; set; }
        public string hold_reason { get; set; }
        public string hold_comments { get; set; }
        public string released_as_of_dt { get; set; }
        public string released_by { get; set; }
        public string released_dt { get; set; }
    }
}
