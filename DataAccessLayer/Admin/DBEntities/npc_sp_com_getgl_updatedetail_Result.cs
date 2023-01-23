namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getgl_updatedetail_Result
    {
        public string gl_cd { get; set; }
        public string gl_desc { get; set; }
        public string r2m_cd { get; set; } 
        public int r2m_cd_override_ind { get; set; }
        public string terr_cd { get; set; }
        public int terr_cd_override_ind { get; set; }
        public bool exclude_item_mapping_ind { get; set; }
    }
}
