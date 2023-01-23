using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_commondetail_Result
    {
        public int default_ind { get; set; }       

        public int stk_role_id { get; set; }
        public int stk_role_cd { get; set; }
        public int phone_id { get; set; }
        public string phone_nbr { get; set; }
        public string PhoneType { get; set; }
        public int addr_id { get; set; }
        public string Address { get; set; }
        public string AddrType { get; set; }
        public  int? email_id { get; set; }
        public  string email_addr { get; set; }
        public string emailtype { get; set; }

    }

    public class npc_sp_com_getfly_stkaddrlst_Result
    {
        public int default_ind { get; set; }
        public int No_Column_Name1 { get; set; }
        public int No_Column_Name2 { get; set; }
        public int addr_id { get; set; }
        public string Address { get; set; }
        public string AddrType { get; set; }                
        public string addr_line1 { get; set; }
        public string addr_line2 { get; set; }        
        public string addr_line3 { get; set; }
    }
}
