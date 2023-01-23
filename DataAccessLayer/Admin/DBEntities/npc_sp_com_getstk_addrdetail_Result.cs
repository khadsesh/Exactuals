using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_addrdetail_Result
    {
        public Nullable<bool> default_ind { get; set; }
        public int addr_id { get; set; }
        public bool domestic_ind { get; set; }
        public Nullable<int> system_cd { get; set; }
        public string common_cd { get; set; }
        public string addr1 { get; set; }
        public string addr2 { get; set; }
        public string addr3 { get; set; }
        public string addr4 { get; set; }
        public string city { get; set; }
        public Nullable<int> domestic_state_cd { get; set; }
        public string foreign_state { get; set; }
        public string zip { get; set; }
        public string country { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
