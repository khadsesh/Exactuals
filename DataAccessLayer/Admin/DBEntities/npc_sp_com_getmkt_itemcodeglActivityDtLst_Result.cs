using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getmkt_itemcodeglActivityDtLst_Result
    {
        public string gl_source_cd { get; set; }
        public string gl_cd { get; set; }
        public string lvl { get; set; }
        public string eff_dt { get; set; }
        public string exp_dt { get; set; }
        public string gl_desc { get; set; }
    }
}
