namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getpa_filterlist_Result
    {
        public int filter_id { get; set; }
        public string filter_desc { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
    }

    public class npc_sp_par_getpa_filterdetail_Result
    {
        public string filter_desc { get; set; }
        public string created_dt { get; set; }
        public string created_by { get; set; }
        public string revised_dt { get; set; }
        public string revised_by { get; set; }
    }

    public class npc_sp_par_updpa_filterdetail_Result { }

    public class npc_sp_par_getpa_filter_incexclist_Result
    {
        public int? filter_exclude_id { get; set; }
        public int? include_ind { get; set; }
        public string include_type { get; set; }
        public string exclude_desc { get; set; }
        public string detail { get; set; }
    }

    public class npc_sp_par_getpa_filter_incexcdetail_Result
    {
        public int? include_ind { get; set; }
        public string exclude_desc { get; set; }
        public string r2m_group_cd { get; set; }
        public string terr_cd { get; set; }
        public string short_nm { get; set; }
        public string source_cd { get; set; }
        public int? video_ind { get; set; }
        public string label_cd { get; set; }
        public string data_origin_source_cd { get; set; }
        public string data_origin_desc { get; set; }
        public string data_origin_cd { get; set; }
        public int? coll_type_cd { get; set; }
        public int? rev_type_cd { get; set; }
        public int? dist_channel_id { get; set; }
        public int? sales_category_cd { get; set; }
    }

    public class npc_sp_par_updpa_filter_incexcdetail_Result { }
}
