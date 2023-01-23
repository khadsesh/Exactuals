namespace DataAccessLayer.Common.DBEntities
{
    public class npc_sp_com_gethomeaccess_Result
    {
        public int child_id { get; set; }
        public string image_file_nm { get; set; }
        public string window_tag { get; set; }
        public string window_desc { get; set; }
        public string page_nm { get; set; }
        public string search_page_nm { get; set; }
        public string detail_page_nm { get; set; }
        public int next_window_id { get; set; }
    }
}
