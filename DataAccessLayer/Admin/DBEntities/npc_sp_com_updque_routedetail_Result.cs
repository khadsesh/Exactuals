using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_updque_routedetail_Result
    {
        public int Proute_id { get; set; }
        public string Proute_desc { get; set; }
        public int Pdept_cd { get; set; }
        public Nullable<int> Proute_type_cd { get; set; }
        public Nullable<int> Pskill_level_cd { get; set; }
        public Nullable<int> Preview_by { get; set; }
        public string PAction { get; set; }        
    }
}
