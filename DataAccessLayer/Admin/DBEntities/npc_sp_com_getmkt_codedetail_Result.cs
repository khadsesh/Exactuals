using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getmkt_codedetail_Result
    {
        public string code { get; set; }
        public string description { get; set; }
        public Nullable<bool> marketdefault { get; set; }
        public string created_by { get; set; }
        public System.DateTime created_dt { get; set; }
        public string revised_by { get; set; }
        public Nullable<System.DateTime> revised_dt { get; set; }
    }
}
