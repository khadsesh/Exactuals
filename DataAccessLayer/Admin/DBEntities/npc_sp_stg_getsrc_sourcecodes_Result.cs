using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_stg_getsrc_sourcecodes_Result
    {
        public int system_cd { get; set; }
        public string common_cd { get; set; }
        public string cal_source_cd { get; set; }
        public string cal_source_desc { get; set; }
        public string source_cd { get; set; }
        public string source_desc { get; set; }
        public string feeder_system_cd { get; set; }
        public string feeder_system_desc { get; set; }

    }
}
