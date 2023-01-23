namespace DataAccessLayer.Admin.DBEntities
{
    using System;
    
    public class npc_sp_com_getsec_windetail_Result
    {
        public int window_id { get; set; }
        public string window_tag { get; set; }
        public string window_desc { get; set; }
        public string page_nm { get; set; }
        public string report_desc { get; set; }
        public Nullable<int> detail_window_id { get; set; }
        public Nullable<int> search_window_id { get; set; }

        public int application_id { get; set; }
        public int role_id { get; set; }
        public bool tab_ind { get; set; }
        public bool view_ind { get; set; }
        public bool insert_ind { get; set; }
        public bool update_ind { get; set; }
        public bool delete_ind { get; set; }
        public bool copy_ind { get; set; }
        public int application_role_id { get; set; }
        public string window_type_desc { get; set; }

        public string window_type_cd { get; set; }
        public string created_dt  { get; set; }
        public string created_by  { get; set; }
        public string revised_dt  { get; set; }
        public string revised_by  { get; set; }
        public string image_file_nm { get; set; }
        public string search_win_na { get; set; }
        public string detail_win_na { get; set; }
    }
}
