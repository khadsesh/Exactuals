using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_stg_getsrc_caldate_Result
    {
        public string cal_source_cd { get; set; }
        public string cal_freq { get; set; }
        public string cal_day { get; set; }
        public DateTime cal_date { get; set; }
        public string day_desc { get; set; }
    }
}
