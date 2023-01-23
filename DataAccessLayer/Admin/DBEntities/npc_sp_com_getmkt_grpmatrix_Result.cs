using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getmkt_grpmatrix_Result
    {
        public string mfm_cd { get; set; }
        public string mfm_desc { get; set; }
        public string r2m_group_cd { get; set; }
        public string r2m_group_desc { get; set; }
    }
}
