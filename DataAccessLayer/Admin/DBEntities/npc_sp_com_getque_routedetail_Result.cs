using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getque_routedetail_Result
    {
        public string route_desc { get; set; }
        public Nullable<int> responsible_dept_cd { get; set; }
        public Nullable<int> route_type_cd { get; set; }
        public Nullable<int> skill_level_cd { get; set; }
        public Nullable<int> review_by { get; set; }
    }
}
