namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_com_get_winaccess_Result
    {

        public string page_nm { get; set; }
        public bool view_ind { get; set; }
        public bool insert_ind { get; set; }
        public bool update_ind { get; set; }
        public bool delete_ind { get; set; }
        public bool copy_ind { get; set; }
    }

    public class npc_sp_com_getsec_win_processmgr_Result
    {
        public string window_desc { get; set; }
        public bool view_ind { get; set; }
        public bool insert_ind { get; set; }
        public bool update_ind { get; set; }
        public bool delete_ind { get; set; }
        public bool copy_ind { get; set; }
    }

    public class npc_sp_com_getsec_win_paris_Result
    {
        public string window_desc { get; set; }
        public bool view_ind { get; set; }
        public bool insert_ind { get; set; }
        public bool update_ind { get; set; }
        public bool delete_ind { get; set; }
        public bool copy_ind { get; set; }
    }
}
