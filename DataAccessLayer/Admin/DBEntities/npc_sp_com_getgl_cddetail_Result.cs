using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getgl_cddetail_Result
    {
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public string lvl1 { get; set; }
        public string lvl2 { get; set; }
        public string lvl3 { get; set; }
        public string lvl4 { get; set; }
        public string lvl5 { get; set; }
        public string lvl6 { get; set; }
        public string gl_desc { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string r2m_cd { get; set; }
        public string outside_dist_ind { get; set; }
        public int reverse_sign_ind { get; set; }
        public int exclude_item_mapping_ind { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
    }
}
