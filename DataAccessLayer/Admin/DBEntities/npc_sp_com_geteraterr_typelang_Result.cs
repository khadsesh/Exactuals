using System.ComponentModel.DataAnnotations.Schema;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_geteraterr_typelang_Result
    {
        public string lang_cd { get; set; }
        public string lang_nm { get; set; }
        public string terr_type_cd { get; set; }
        public string terr_type_desc { get; set; }


    }
}
