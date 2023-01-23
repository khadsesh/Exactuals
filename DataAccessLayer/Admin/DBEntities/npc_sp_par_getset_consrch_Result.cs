using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_par_getset_consrch_Result
    {
        public string oblig { get; set; }
        public string contract_group_desc { get; set; }
        public string part_desc { get; set; }
        public int group_id { get; set; }
        public int contract_id { get; set; }        
        public int part_dept_cd { get; set; }
        public string part_job_categ_cd { get; set; }
        public string stk_role_type { get; set; }
        public int cnt { get; set; }       
        public string part_group_type_cd { get; set; }        
        public int company_stk_role_id { get; set; }
    }
}
